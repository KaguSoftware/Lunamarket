// Browser translators (Chrome/Edge "Translate this page") swap React's text nodes for their own <font> wrappers.
// React then calls removeChild/insertBefore on nodes that moved and the whole page crashes on the next update.
// Known workaround (facebook/react#11538): ignore those two calls when the node is no longer where React left it.
const script = `(function(){if(typeof Node!=='function')return;var p=Node.prototype,r=p.removeChild,i=p.insertBefore;
p.removeChild=function(c){if(c.parentNode!==this){if(c.parentNode)c.parentNode.removeChild(c);return c}return r.apply(this,arguments)};
p.insertBefore=function(n,ref){if(ref&&ref.parentNode!==this)return i.call(this,n,null);return i.apply(this,arguments)}})()`

export function TranslateGuard() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />
}
