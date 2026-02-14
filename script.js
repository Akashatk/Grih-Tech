// Default configuration
const defaultConfig = {
  hero_title: 'Transform Your Home With <span class="gradient-text">Smart Living</span>',
  hero_subtitle: 'Discover premium home appliances that blend innovation with elegance. Experience the perfect harmony of technology and design for your modern lifestyle.',
  cta_button_text: 'Explore Products',
  about_title: 'Why Choose Us',
  about_description: 'We are committed to delivering excellence in every product, backed by exceptional service and innovation',
  footer_text: '© 2024 Grih Tech. All rights reserved.',
  background_color: '#FAFBFC',
  surface_color: '#FFFFFF',
  text_color: '#1A1F36',
  primary_action_color: '#FF6B35',
  secondary_text_color: '#64748B',
  font_family: 'Outfit',
  font_size: 16
};

// Initialize Element SDK
if (window.elementSdk) {
  window.elementSdk.init({
    defaultConfig,
    onConfigChange: async (config) => {
      const heroTitle = document.getElementById('hero-title');
      const heroSubtitle = document.getElementById('hero-subtitle');
      const ctaButton = document.getElementById('cta-button');
      const aboutTitle = document.getElementById('about-title');
      const aboutDescription = document.getElementById('about-description');
      const footerText = document.getElementById('footer-text');
      
      // Update text content
      if (heroTitle) heroTitle.innerHTML = config.hero_title || defaultConfig.hero_title;
      if (heroSubtitle) heroSubtitle.textContent = config.hero_subtitle || defaultConfig.hero_subtitle;
      if (ctaButton) ctaButton.textContent = config.cta_button_text || defaultConfig.cta_button_text;
      if (aboutTitle) aboutTitle.textContent = config.about_title || defaultConfig.about_title;
      if (aboutDescription) aboutDescription.textContent = config.about_description || defaultConfig.about_description;
      if (footerText) footerText.textContent = config.footer_text || defaultConfig.footer_text;
      
      // Apply colors
      const bgColor = config.background_color || defaultConfig.background_color;
      const surfaceColor = config.surface_color || defaultConfig.surface_color;
      const textColor = config.text_color || defaultConfig.text_color;
      const primaryColor = config.primary_action_color || defaultConfig.primary_action_color;
      const secondaryTextColor = config.secondary_text_color || defaultConfig.secondary_text_color;
      
      document.body.style.backgroundColor = bgColor;
      
      // Apply font
      const customFont = config.font_family || defaultConfig.font_family;
      const baseFontStack = 'sans-serif';
      document.querySelectorAll('.font-outfit').forEach(el => {
        el.style.fontFamily = `${customFont}, ${baseFontStack}`;
      });
      
      // Apply font size scaling
      const baseSize = config.font_size || defaultConfig.font_size;
      if (heroTitle) heroTitle.style.fontSize = `${baseSize * 3.5}px`;
      if (heroSubtitle) heroSubtitle.style.fontSize = `${baseSize * 1.125}px`;
    },
    mapToCapabilities: (config) => ({
      recolorables: [
        {
          get: () => config.background_color || defaultConfig.background_color,
          set: (value) => {
            config.background_color = value;
            window.elementSdk.setConfig({ background_color: value });
          }
        },
        {
          get: () => config.surface_color || defaultConfig.surface_color,
          set: (value) => {
            config.surface_color = value;
            window.elementSdk.setConfig({ surface_color: value });
          }
        },
        {
          get: () => config.text_color || defaultConfig.text_color,
          set: (value) => {
            config.text_color = value;
            window.elementSdk.setConfig({ text_color: value });
          }
        },
        {
          get: () => config.primary_action_color || defaultConfig.primary_action_color,
          set: (value) => {
            config.primary_action_color = value;
            window.elementSdk.setConfig({ primary_action_color: value });
          }
        },
        {
          get: () => config.secondary_text_color || defaultConfig.secondary_text_color,
          set: (value) => {
            config.secondary_text_color = value;
            window.elementSdk.setConfig({ secondary_text_color: value });
          }
        }
      ],
      borderables: [],
      fontEditable: {
        get: () => config.font_family || defaultConfig.font_family,
        set: (value) => {
          config.font_family = value;
          window.elementSdk.setConfig({ font_family: value });
        }
      },
      fontSizeable: {
        get: () => config.font_size || defaultConfig.font_size,
        set: (value) => {
          config.font_size = value;
          window.elementSdk.setConfig({ font_size: value });
        }
      }
    }),
    mapToEditPanelValues: (config) => new Map([
      ['hero_title', config.hero_title || defaultConfig.hero_title],
      ['hero_subtitle', config.hero_subtitle || defaultConfig.hero_subtitle],
      ['cta_button_text', config.cta_button_text || defaultConfig.cta_button_text],
      ['about_title', config.about_title || defaultConfig.about_title],
      ['about_description', config.about_description || defaultConfig.about_description],
      ['footer_text', config.footer_text || defaultConfig.footer_text]
    ])
  });
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
