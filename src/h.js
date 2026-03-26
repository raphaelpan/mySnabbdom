import vnode from './vnode';

/**
 * 
 * @param {*} sel 选择器 
 * @param {*} data 
 * @param {*} c 
 * @returns 
 */
export default function h(sel, data, c) {
    // 修正参数验证，使h函数更灵活
    if (arguments.length < 2) {
        throw new Error('至少需要传入2个参数');
    }
    
    // 如果第二个参数是字符串或数字，则表示没有数据对象，直接调整参数
    if (typeof arguments[1] === 'string' || typeof arguments[1] === 'number' || Array.isArray(arguments[1])) {
        c = data;
        data = {};
    }

    if (typeof c == 'string' || typeof c == 'number'){
        return vnode(sel, data, undefined, c, undefined);
    }
    if(Array.isArray(c)){
        let children = [];
        for (let i = 0; i < c.length; i++){
            if(typeof c[i] !== 'object' || !c[i].hasOwnProperty('sel')){
                throw new Error('第三个参数数组中的每一项必须是h函数生成的虚拟节点');
            }
            children.push(c[i]);
        }
        return vnode(sel, data, children, undefined, undefined); 
    }
    if (typeof c == 'object' && c.hasOwnProperty('sel')){
        return vnode(sel, data, [c], undefined, undefined);
    }
    
    // 如果只有两个参数且第二个是字符串或数字
    if (arguments.length === 2 && (typeof data === 'string' || typeof data === 'number')) {
        return vnode(sel, {}, undefined, data, undefined);
    }
    
    // 如果只有两个参数且第二个是数组
    if (arguments.length === 2 && Array.isArray(data)) {
        let children = [];
        for (let i = 0; i < data.length; i++){
            if(typeof data[i] !== 'object' || !data[i].hasOwnProperty('sel')){
                throw new Error('第二个参数数组中的每一项必须是h函数生成的虚拟节点');
            }
            children.push(data[i]);
        }
        return vnode(sel, {}, children, undefined, undefined);
    }
}