let listeners = {};


export function on(eventName, functionCall){
    if (!(eventName in listeners)){
        listeners[eventName] = [];
    } 

    listeners[eventName].push(functionCall);
}

export function emit(eventName, payload){
    if (!(eventName in listeners)) {
        console.log("There is no event name for " + eventName);
        return;
    }

    for (let i = 0; i < listeners[eventName].length; i++){
        listeners[eventName][i](payload);
    }
}

const bus = {
    on,
    emit
}

export {bus};