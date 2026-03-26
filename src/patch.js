import createElement from "./createElement.js";
import patchVnode from "./patchVnode.js";
import vnode from "./vnode.js";

export default function patch(oldVnode, newVnode) {

    // 检查oldVnode是否是真实DOM
    if (oldVnode == undefined || !(oldVnode.hasOwnProperty('sel'))) {
        // 将真实DOM转换为虚拟节点
        oldVnode = vnode(oldVnode.tagName.toLowerCase(), {}, [], undefined, oldVnode);
    }

    // 检查新旧节点是否相同
    if (oldVnode.sel == newVnode.sel && oldVnode.key == newVnode.key) {
        // 更新节点
        patchVnode(oldVnode, newVnode);
    } else {
        // 替换节点
        let domNode = createElement(newVnode);
        
        // 确保oldVnode.elm存在且有父节点
        if (oldVnode.elm && oldVnode.elm.parentNode && domNode) {
            oldVnode.elm.parentNode.replaceChild(domNode, oldVnode.elm);
        }
    }
}