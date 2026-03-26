import createElement from "./createElement.js";
import updateChildren from "./updateChildren.js";

export default function patchVnode(oldVnode, newVnode) {

  if (oldVnode === newVnode) return;

  if (newVnode.text !== undefined && newVnode.text !== '') {
    // 新节点有text属性
    if (newVnode.text !== oldVnode.text) {
      oldVnode.elm.innerText = newVnode.text;

    }
  } else {
    // 新节点没有text属性，有children
    if (oldVnode.children !== undefined && oldVnode.children.length > 0) {
      // 老虚拟节点和新虚拟节点都有children
      updateChildren(oldVnode.elm, oldVnode.children, newVnode.children);
    } else {
      // 老虚拟节点没有children，新虚拟节点有children
      oldVnode.elm.innerHTML = "";
      if (newVnode.children !== undefined && newVnode.children.length > 0) {
        for (let i = 0; i < newVnode.children.length; i++) {
          let dom = createElement(newVnode.children[i]);
          oldVnode.elm.appendChild(dom);
        }
      }
    }
  }
}