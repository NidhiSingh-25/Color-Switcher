class MyComponent {
  constructor() {
    this.animationId = 0;
  }

  ngOnInit() {
    this.initializeAnimations();
  }

  ngOnDestroy() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
  }

  initializeAnimations() {
    // Add floating animation to particles
    const particles = document.querySelectorAll('.floating-particle');
    particles.forEach((particle, index) => {
      particle.style.animationDelay = `${index * 0.5}s`;
    });

    // Add typing effect to name
    this.typewriterEffect();
  }

  typewriterEffect() {
    const nameElement = document.querySelector('.typewriter');
    if (nameElement) {
      const text = 'Priya Tiwari';
      nameElement.textContent = '';

      let i = 0;
      const timer = setInterval(() => {
        if (i < text.length) {
          nameElement.textContent += text.charAt(i);
          i++;
        } else {
          clearInterval(timer);
        }
      }, 100);
    }
  }

  scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }

  openSocialLink(platform) {
    const links = {
      linkedin: 'https://linkedin.com',
      github: 'https://github.com',
      twitter: 'https://twitter.com',
      youtube: 'https://youtube.com',
      instagram: 'https://instagram.com'
    };

    window.open(links[platform], '_blank');
  }
}

// Example usage:
const component = new MyComponent();
document.addEventListener('DOMContentLoaded', () => {
  component.ngOnInit();

  // Optionally add event listeners to buttons:
  // document.getElementById('linkedinButton').addEventListener('click', () => {
  //   component.openSocialLink('linkedin');
  // });
});

// Cleanup if needed (simulate Angular's ngOnDestroy):
// window.addEventListener('beforeunload', () => {
//   component.ngOnDestroy();
// });
