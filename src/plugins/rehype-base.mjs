// Prefixes the site base path to root-relative links written in posts ("/posts/x/" -> "/alwaysreadytools-blog/posts/x/").
export default function rehypeBase({ base = '/' } = {}) {
  const prefix = base.replace(/\/$/, '');
  const fix = (url) =>
    typeof url === 'string' && url.startsWith('/') && !url.startsWith('//') && prefix && !url.startsWith(prefix + '/')
      ? prefix + url
      : url;
  const walk = (node) => {
    if (node.type === 'element' && node.properties) {
      if (node.tagName === 'a') node.properties.href = fix(node.properties.href);
      if (node.tagName === 'img') node.properties.src = fix(node.properties.src);
    }
    (node.children || []).forEach(walk);
  };
  return (tree) => walk(tree);
}
