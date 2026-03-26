import createElement from './createElement.js';
import patchVnode from './patchVnode.js';

export default function updateChildren(parentElm, oldVCh, newVCh) {

    let oldStartIdx = 0; //旧虚拟节点的开始索引
    let newStartIdx = 0; //新虚拟节点的开始索引
    let oldEndIdx = oldVCh.length - 1; //旧虚拟节点的结束索引
    let newEndIdx = newVCh.length - 1; //新虚拟节点的结束索引
    let oldStartVnode = oldVCh[0]; //旧虚拟节点的开始节点
    let newStartVnode = newVCh[0]; //新虚拟节点的开始节点
    let oldEndVnode = oldVCh[oldEndIdx]; //旧虚拟节点的结束节点
    let newEndVnode = newVCh[newEndIdx]; //新虚拟节点的结束节点
    let keyMap = null;

    while (oldStartIdx <= oldEndIdx && newStartIdx <= newEndIdx) {

        if (oldStartVnode == null || oldVCh[oldStartIdx] == undefined){
            oldStartVnode = oldVCh[++oldStartIdx];
        } else if (oldEndVnode == null || oldVCh[oldEndIdx] == undefined) {
            oldEndVnode = oldVCh[--oldEndIdx];
        } else if (newStartVnode == null || newVCh[newStartIdx] == undefined) {
            newStartVnode = newVCh[++newStartIdx];
        } else if (newEndVnode == null || newVCh[newEndIdx] == undefined) {
            newEndVnode = newVCh[--newEndIdx];
        } else if (isSameVnode(oldStartVnode, newStartVnode)) {
            //比对方法一：从前往后比对新虚拟节点的前面节点和新虚拟节点的前面节点
            console.log("1、新前和旧前比较:", oldStartVnode, newStartVnode);
            patchVnode(oldStartVnode, newStartVnode);
            oldStartVnode = oldVCh[++oldStartIdx];
            newStartVnode = newVCh[++newStartIdx];

        } else if (isSameVnode(oldEndVnode, newEndVnode)) {
            //比对方法二：从后往前比较新虚拟节点的结束节点和旧虚拟节点的结束节点
            console.log("2、新后和旧后比较：", oldEndVnode, newEndVnode);
            patchVnode(oldEndVnode, newEndVnode);
            oldEndVnode = oldVCh[--oldEndIdx];
            newEndVnode = newVCh[--newEndIdx];

        } else if (isSameVnode(oldStartVnode, newEndVnode)) {
            //比对方法三：从新虚拟节点的后面节点和从旧虚拟节点的前面节点比较
            console.log("3、新后和旧前比较：", oldStartVnode, newEndVnode);
            patchVnode(oldStartVnode, newEndVnode);
            parentElm.insertBefore(oldStartVnode.elm, oldEndVnode.elm.nextSibling);
            oldVCh[oldStartIdx] = null; // 标记为已处理
            oldStartVnode = oldVCh[++oldStartIdx];
            newEndVnode = newVCh[--newEndIdx];
        } else if (isSameVnode(oldEndVnode, newStartVnode)) {
            //比对方法四：从新虚拟节点的前面节点和从旧虚拟节点的后面节点比较
            console.log("4、新前和旧后比较：", oldEndVnode, newStartVnode);
            patchVnode(oldEndVnode, newStartVnode);
            parentElm.insertBefore(oldEndVnode.elm, oldStartVnode.elm);
            oldEndVnode = oldVCh[--oldEndIdx];
            newStartVnode = newVCh[++newStartIdx];


        } else {
            //都没有匹配上
            //将旧虚拟节点的Key值映射保存在keyMap中，通过key值来获取新虚拟旧节点是否在旧虚拟节点有有相同的节点
            //如果有，则说明新虚拟节点在旧虚拟节点中存在，则不需要创建，只需要移动到新的位置即可
            //如果没有，则说明新虚拟节点在旧虚拟节点中不存在，则需要创建新节点
            if (!keyMap) {
                keyMap = {};
                for (let i = oldStartIdx; i <= oldEndIdx; i++) {
                    let key = oldVCh[i].key;
                    if (key) {
                        keyMap[key] = i;
                    }
                }
                console.log("keyMap:", keyMap);
            }
            console.log("5、都没有匹配上：", oldStartVnode, newStartVnode);

            let idxInOld = keyMap[newStartVnode.key];

            if (idxInOld === undefined) {
                console.log("创建新节点：", newStartVnode);
                parentElm.insertBefore(createElement(newStartVnode), oldStartVnode.elm);

            } else {
                let elmToMove = oldVCh[idxInOld];
                console.log("需要移动的旧节点：", elmToMove);
                patchVnode(elmToMove, newStartVnode);
                oldVCh[idxInOld] = undefined; // 标记为已处理
                parentElm.insertBefore(elmToMove.elm, oldStartVnode.elm);
            }
            newStartVnode = newVCh[++newStartIdx];
        }

    }

    //处理剩余的新节点或旧节点
    if (newStartIdx <= newEndIdx) {
        // 新节点有剩余，需要插入
        console.log("处理剩余的新节点：", newStartIdx, newEndIdx);
        for (let i = newStartIdx; i <= newEndIdx; i++) {
            console.log("插入新节点：", newVCh[i]);
            // 寻找插入位置的参考节点：新虚拟节点数组中剩余部分之后的第一个节点
            let refEle = newVCh[newEndIdx + 1]?.elm || null;
            parentElm.insertBefore(createElement(newVCh[i]), refEle);

        }

    } else if (oldStartIdx <= oldEndIdx) {
        // 旧节点有剩余，需要删除
        for (let i = oldStartIdx; i <= oldEndIdx; i++) {
            if (oldVCh[i]) {
                console.log("删除旧节点：", oldVCh[i]);
                parentElm.removeChild(oldVCh[i].elm);
            }
        }
    }
}

function isSameVnode(oldVnode, newVnode) {
    return newVnode.key === oldVnode.key && newVnode.sel === oldVnode.sel;
}