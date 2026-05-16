/**
 * reveal — triggers .revealed class when element enters viewport
 */
export function reveal(node, { threshold = 0.12, delay = 0 } = {}) {
  if (typeof IntersectionObserver === 'undefined') {
    node.classList.add('revealed');
    return { destroy() {} };
  }
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        const timer = setTimeout(() => {
          node.classList.add('revealed');
        }, delay);
        observer.unobserve(node);
        return () => clearTimeout(timer);
      }
    },
    { threshold }
  );
  observer.observe(node);
  return { destroy: () => observer.disconnect() };
}

/**
 * tilt — subtle 3D tilt on hover
 */
export function tilt(node, { max = 8, perspective = 800, scale = 1.02 } = {}) {
  if (typeof window === 'undefined') return { destroy() {} };
  function handleMouseMove(e) {
    const rect = node.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotateX = ((y - cy) / cy) * -max;
    const rotateY = ((x - cx) / cx) * max;
    node.style.transform = `perspective(${perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})`;
    node.style.transition = 'transform 0.1s';
  }
  function handleMouseLeave() {
    node.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)';
    node.style.transition = 'transform 0.5s cubic-bezier(0.34,1.56,0.64,1)';
  }
  node.addEventListener('mousemove', handleMouseMove);
  node.addEventListener('mouseleave', handleMouseLeave);
  return {
    destroy() {
      node.removeEventListener('mousemove', handleMouseMove);
      node.removeEventListener('mouseleave', handleMouseLeave);
    }
  };
}

/**
 * typewriter — types text character by character
 */
export function typewriter(node, { speed = 40, delay = 0 } = {}) {
  const text = node.textContent;
  node.textContent = '';
  let i = 0;
  let timer;
  const start = setTimeout(() => {
    timer = setInterval(() => {
      node.textContent = text.slice(0, ++i);
      if (i >= text.length) clearInterval(timer);
    }, speed);
  }, delay);
  return {
    destroy() {
      clearTimeout(start);
      clearInterval(timer);
    }
  };
}
