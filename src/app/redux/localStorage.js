export const loadTodosFromStorage = () => {
    if(typeof window === "undefined") return [];

    try{
        const data  = localStorage.getItem("todos");
        return data ? JSON.parse(data) : [];

    }catch (error) {
        return [];
    }
}

export const saveTodosToStorage = (todos) => {
    if(typeof window === "undefined") return;

    try{
        localStorage.setItem("todos" , JSON.stringify(todos));
    }catch(error){
        console.log("Error saving todos" , error)
    }
}