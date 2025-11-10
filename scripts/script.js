const form = document.getElementById("form-id");
const table_body= document.getElementsByClassName("table-body")[0];

function load_table_data(){

    //return
    const raw = sessionStorage.getItem("table_data");
    if(!raw){
        return [];
    }
    try {
        return JSON.parse(raw);
    } catch (error) {
        console.error("Nesto nije ok", error);
        return [];
    }
}

function save_table_data(data_array){
sessionStorage.setItem("table_data", JSON.stringify(data_array));
}

function populate_table_data(table_data){
    table_body.innerHTML="";
    table_data.forEach((row)=>{
        const table_row= document.createElement("tr");
        for(const kljuc in row ){
            const cell= document.createElement("td");
            cell.textContent= row[kljuc];
            table_row.appendChild(cell);

        }
        table_body.appendChild(table_row);
    });
}

document.addEventListener("DOMContentLoaded", ()=>{
    const data_from_storage= load_table_data();
    populate_table_data(data_from_storage);
});

form.addEventListener("submit", (e)=>{
    e.preventDefault();
    const form_data= new FormData(form);
    const new_obj_row={};
    for(const [kljuc, vrednost] of form_data.entries()){
        if(vrednost.trim()===""){
            alert("Unesi svoju zelju");
            return;
        }
        new_obj_row[kljuc] = vrednost;
    }

    new_obj_row["time_stamp"]= new Date().toLocaleString();
    const current_data= load_table_data();
    current_data.push(new_obj_row);
    save_table_data(current_data);
    populate_table_data(current_data);
    form.reset();
});

