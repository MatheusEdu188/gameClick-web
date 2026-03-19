export function salvarLocalStorage(key, value){
    localStorage.setItem(key, JSON.stringify(value))
}

export function salvarVariavel(key,value){
    localStorage.setItem(key, value);
}