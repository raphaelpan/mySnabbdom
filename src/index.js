import h from "./h.js";
import patch from "./patch.js";
/**
 * 测试用例一：var vnode = h('ul', {}, [
    h('li', { key: 'A' }, 'A'),
    h('li', { key: 'B' }, 'B'),
    h('li', { key: 'C' }, 'C'),
    h('li', { key: 'G' }, 'G'),
    h('li', { key: 'D' }, 'D'),
    h('li', { key: 'E' }, 'E')
]);
 * 测试用例二：var vnode2 = h('ul', {}, [
    h('li', { key: 'Q' }, 'Q'),
    h('li', { key: 'C' }, 'C'),
    h('li', { key: 'E' }, 'E'),
    h('li', { key: 'B' }, 'B'),
    h('li', { key: 'T' }, 'T'),
    h('li', { key: 'G' }, 'G'),
    h('li', { key: 'A' }, 'A'),
    h('li', { key: 'D' }, 'D'),
    h('li', { key: 'F' }, 'F'),
    h('li', { key: 'H' }, 'H'),
    h('li', { key: 'I' }, 'I')
 * 
 */
var vnode = h('ul', {}, [
    h('li', { key: 'A' }, 'A'),
    h('li', { key: 'B' }, 'B'),
    h('li', { key: 'C' }, 'C'),
    h('li', { key: 'G' }, 'G'),
    h('li', { key: 'D' }, 'D'),
    h('li', { key: 'E' }, 'E')
]);

var container = document.getElementById('container');

patch(container, vnode);


var vnode2 = h('ul', {}, [
    h('li', { key: 'Q' }, 'Q'),
    h('li', { key: 'C' }, 'C'),
    h('li', { key: 'E' }, 'E'),
    h('li', { key: 'B' }, 'B'),
    h('li', { key: 'T' }, 'T'),
    h('li', { key: 'G' }, 'G'),
    h('li', { key: 'A' }, 'A'),
    h('li', { key: 'D' }, 'D'),
    h('li', { key: 'F' }, 'F'),
    h('li', { key: 'H' }, 'H'),
    h('li', { key: 'I' }, 'I')


]);
// 使用容器作为旧节点进行patch操作
patch(vnode, vnode2);
