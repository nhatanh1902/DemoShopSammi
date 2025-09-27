function deleteDb(){
    if(localStorage.getItem('products')!=null){
        localStorage.removeItem('products')
        console.log("ok")
    }
}
deleteDb()