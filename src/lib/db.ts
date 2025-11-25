export function createDatabase(){
    return new Promise((resolve, reject)=>{
        const request = indexedDB.open("notes", 3);

        request.onsuccess = ((event)=>{
            const db = event.target.result;
            console.log("Connected to DB successfully")
            resolve(db);
        })

        request.onerror = ((event)=>{
            console.log("Error connecting to DB: ", event.target.error?.message)
            reject(event.target.error?.message)
        })
    })


}