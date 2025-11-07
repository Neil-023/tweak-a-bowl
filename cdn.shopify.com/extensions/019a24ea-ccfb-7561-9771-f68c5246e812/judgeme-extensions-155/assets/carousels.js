(function() {
  window.jdgmCarouselMode = window.jdgmCarouselMode || {};
  const VERIFIED_SVG = '<svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" fill="currentColor" width="20" height="20"><path d="M8.9375 10.875L7.6875 9.64583C7.53472 9.49306 7.36111 9.41667 7.16667 9.41667C6.97222 9.41667 6.79861 9.49306 6.64583 9.64583C6.49306 9.79861 6.41667 9.97569 6.41667 10.1771C6.41667 10.3785 6.49306 10.5556 6.64583 10.7083L8.41667 12.4792C8.56944 12.6319 8.74306 12.7083 8.9375 12.7083C9.13194 12.7083 9.30556 12.6319 9.45833 12.4792L13.3542 8.58333C13.5069 8.43056 13.5833 8.25347 13.5833 8.05208C13.5833 7.85069 13.5069 7.67361 13.3542 7.52083C13.2014 7.36806 13.0278 7.29167 12.8333 7.29167C12.6389 7.29167 12.4653 7.36806 12.3125 7.52083L8.9375 10.875ZM10 18C8.90278 18 7.86806 17.7917 6.89583 17.375C5.92361 16.9583 5.07292 16.3854 4.34375 15.6562C3.61458 14.9271 3.04167 14.0764 2.625 13.1042C2.20833 12.1319 2 11.0972 2 10C2 8.88889 2.20833 7.85069 2.625 6.88542C3.04167 5.92014 3.61458 5.07292 4.34375 4.34375C5.07292 3.61458 5.92361 3.04167 6.89583 2.625C7.86806 2.20833 8.90278 2 10 2C11.1111 2 12.1493 2.20833 13.1146 2.625C14.0799 3.04167 14.9271 3.61458 15.6562 4.34375C16.3854 5.07292 16.9583 5.92014 17.375 6.88542C17.7917 7.85069 18 8.88889 18 10C18 11.0972 17.7917 12.1319 17.375 13.1042C16.9583 14.0764 16.3854 14.9271 15.6562 15.6562C14.9271 16.3854 14.0799 16.9583 13.1146 17.375C12.1493 17.7917 11.1111 18 10 18Z"/></svg>';
  window.jdgmCarouselUtils = {
    buildBadge: function() { return '<span class="jdgm-reviewer-verified-icon">' + VERIFIED_SVG + '</span>'; },

    starClass: function(score, position) {
      const decimal = parseFloat((score % 1).toFixed(2));
      let sClass = 'jdgm-star jdgm--off';
      if (position <= Math.floor(score)) {
        sClass = 'jdgm-star jdgm--on';
      } else if (position === Math.ceil(score) && decimal > 0.25) {
        if (decimal > 0.75) {
          sClass = 'jdgm-star jdgm--on';
        } else if (decimal > 0.25) {
          sClass = 'jdgm-star jdgm--half';
        }
      }
      return sClass;
    },

    buildStars: function(review, settings) {
      let starsHtml = '';
      if (settings.stars_size !== 'hidden') {
        let stars = '';
        for (let i = 1; i <= 5; i++) { stars += `<span class="${this.starClass(review.rating, i)}"></span>`; }
        starsHtml = `<div class="jdgm-stars">${stars}</div>`;
      }
      return starsHtml;
    },

    setStarsColor: function(carousel, settings) {
      if (typeof jdgmSettings !== 'undefined' && (settings.stars_color == 'rgba(0,0,0,0)' || !settings.stars_color)) { carousel.querySelectorAll('.jdgm-media-card .jdgm-star').forEach(star => { star.style.color = jdgmSettings.widget_primary_color || '#108474'; }); }
    },

    setAverage: function(carousel, average) {
      const container = carousel.querySelector('.jdgm-average-rating .jdgm-stars');
      if (!container) return;
      container.innerHTML = '';
      for (let i = 1; i <= 5; i++) {
        const star = document.createElement('span');
        star.className = this.starClass(average, i);
        container.appendChild(star);
      }
    },

    setVerified: function(carousel) {
      if (typeof jdgmSettings !== 'undefined' && jdgmSettings.widget_show_verified_branding) {
        let badge = carousel.querySelector('.jdgm-verified-badge');
        if (badge) { badge.classList.remove('jdgm-hidden'); }
      }
    },

    showCard: function(carousel, state) {
      carousel.querySelectorAll('.jdgm-testimonial, .jdgm-media-card').forEach((c, i) => {
        c.classList.toggle('active', i === state.index);
        if (state.carousel_style === 'perspective') {
          c.classList.toggle('secondary', Math.abs(i - state.index) > 1);
        }
      });
    },

    getCarousel: function(blockId) {
      return document.querySelector(`.jdgm-testimonials-carousel[data-jdgm-block-id="${blockId}"], .jdgm-videos-carousel[data-jdgm-block-id="${blockId}"]`);
    },

    getReviews: function(params, settings) {
      const queryParams = new URLSearchParams(params);
      if (params.reviews_selection === 'current_product' && settings.product_id) {
        queryParams.set('product_ids', settings.product_id);
      } else if (params.reviews_selection === 'current_collection' && settings.collection_id) {
        queryParams.set('collection_id', settings.collection_id);
      } else if (params.reviews_selection === 'custom_products') {
        let productIds = settings.product_ids;
        if (typeof productIds === 'string') {
          try {
            productIds = JSON.parse(productIds);
          } catch (error) { productIds = []; }
          }
        if (productIds && Array.isArray(productIds) && productIds.length > 0) {
          productIds.forEach(id => { queryParams.append('product_ids[]', id); });
        }
      }
      const apiHost = jdgm.API_HOST.endsWith('/') ? jdgm.API_HOST : jdgm.API_HOST + '/';
      return fetch(`${apiHost}reviews/reviews_for_carousel?${queryParams}`)
        .then(response => response.json())
        .then(data => data.reviews)
        .catch(error => []);
    },

    buildCards: function(carousel, settings, buildFunction) {
      const state = window.jdgmCarouselMode[carousel.dataset.jdgmBlockId];
      if (!state) return;
      buildFunction(carousel, settings, state);
    },

    initCarousel: async function(blockId, settings, average, params, buildFunction) {
      let carousel = this.getCarousel(blockId);
      if (!carousel) return;
      if (!window.jdgmCarouselMode[blockId]) {
        window.jdgmCarouselMode[blockId] = { index: 0, slideInterval: null, reviews: [], revCount: 0, carousel_style: settings.carousel_style };
      }
      const state = window.jdgmCarouselMode[blockId];
      this.setAverage(carousel, average);
      this.setVerified(carousel);

      if ((settings.show_sample_reviews === true || settings.show_sample_reviews === 'true') && (settings.design_mode === true || settings.design_mode === 'true')) {
        state.revCount = 5;
      } else {
        state.reviews = await this.getReviews(params, settings);
        state.revCount = state.reviews.length;
        carousel.style.setProperty('--slides-count', `${state.revCount}`);
        this.buildCards(carousel, settings, buildFunction);
      }
      if (state.revCount >= settings.min_reviews) { carousel.classList.remove('jdgm-hidden'); }

      if (settings.carousel_type === 'videos') {
        this.setStarsColor(carousel, settings)
        if (carousel.offsetWidth <= 818 && carousel.querySelector('.jdgm-arrows--bottom')) {
          state.index = 1;
        } else {
          const container = carousel.getBoundingClientRect();
          let visibleCount = 0;
          carousel.querySelectorAll('.jdgm-card').forEach(card => {
            const c = card.getBoundingClientRect();
            if (c.left >= container.left && c.right <= container.right) { visibleCount++; }
          });
          state.index = Math.floor((visibleCount - 1) / 2);
        }
      }
      this.showCard(carousel, state);

      // For video carousels, timer is handled by video_carousel.js in widget_frontend
      if (settings.carousel_type !== 'videos' && settings.transition_speed > 0) {
        if (state.slideInterval) clearInterval(state.slideInterval);
        state.slideInterval = setInterval(function() {
          window.nextCard(blockId);
        }, settings.transition_speed * 1000);

        carousel.addEventListener('mouseenter', function() {
          if (state.slideInterval) clearInterval(state.slideInterval);
        });

        carousel.addEventListener('mouseleave', function() {
          state.slideInterval = setInterval(function() {
            window.nextCard(blockId);
          }, settings.transition_speed * 1000);
        });
      }
    }
  };
})();
