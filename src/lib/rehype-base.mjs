/** Adds the base path to internal links and images written in Markdown. */
export default function rehypeBase({ base = '/' } = {}) {
  const prefix = base.replace(/\/$/, '');
  const walk = (node) => {
    for (const key of ['href', 'src']) {
      const v = node.properties?.[key];
      if (typeof v === 'string' && v.startsWith('/') && !v.startsWith('//')) node.properties[key] = prefix + v;
    }
    node.children?.forEach(walk);
  };
  return walk;
}
