// Function Create
let data = [];
function tambahData(){

    let nama = document.getElementById("name").value;
    let progress = document.getElementById("progBar").value;
    let detail = document.getElementById("detail").value;

    if (nama == "" || detail == "" || progress == 0) {
        alert("Harap Isi seluruh field!");
        return;
    }

    const time = new Date().toLocaleDateString('id-ID', { 
            day: '2-digit', 
            month: 'short', 
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
    });


    data.push(
        {
            id : Math.random(),
            nama: nama.toUpperCase(),
            progress: progress,
            detail: detail,
            waktu : time
        }
    );

    tampilkan()
   
}
// Function Read
function tampilkan(){
    let output = ``

    for(let i = 0; i < data.length; i++){
        let s = data[i]
        let full = s.progress == 100

        output +=
        `
        <div class="${full ? "mastered" : "skill-container"}">
            <div class="skill-info">
                <h3>${s.nama} <span>${full? "⭐" : ""}</span></h3>
                <h4>${s.waktu}</h4>
                <h3>${s.progress}%</h3>
            </div>
            <div class="prog-bar">
                <div class="${full? "mastered-progFill" : "prog-fill"}" style = "width : ${s.progress}%"></div>
            </div>

            <h6>Detail skill :</h6>
            <textarea class = "skillDetail" disabled>${s.detail}</textarea>

            <div class="skill-btns">
                <button onclick="select(data[${i}])" class = "edit">Edit</button>
                <button onclick="hapus(${i})" class = "delete">Delete</button>
            </div>
        </div>
        `
    }

    document.getElementById('output').innerHTML = output

    document.getElementById('name').value = ''
    document.getElementById('progBar').value = 0
    document.getElementById('progVal').innerText = '0%'
    document.getElementById('detail').value = '' 
}
// Function Update
function select(targetData){

    document.getElementById('UpdateStateBtn').style.display = 'grid'
    document.getElementById('addData').style.display = 'none'

    document.getElementById('id').value = targetData.id
    document.getElementById('name').value = targetData.nama
    document.getElementById('progBar').value = targetData.progress
    document.getElementById('progVal').innerText = `${targetData.progress}%`
    document.getElementById('detail').value = targetData.detail

}

function save(){

    document.getElementById('UpdateStateBtn').style.display = 'none'
    document.getElementById('addData').style.display = 'block'

    let id = document.getElementById('id').value;
    let nama = document.getElementById("name").value;
    let progress = document.getElementById("progBar").value;
    let detail = document.getElementById("detail").value;

    const updTime = new Date().toLocaleDateString('id-ID', {
            day: '2-digit', 
            month: 'short', 
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
    });

    let index = data.findIndex(i => i.id == id)

    data[index].nama = nama
    data[index].progress = progress
    data[index].detail = detail
    data[index].waktu = `${updTime} (updated)`

    tampilkan()
}
function cancel(){

    document.getElementById('UpdateStateBtn').style.display = 'none'
    document.getElementById('addData').style.display = 'block'
    
    tampilkan()
}

// function Delete
function hapus(index){

    if(confirm('Apakah anda yakin ingin menghapus data ini?')){
        data.splice(index, 1);
        tampilkan()
    }
    
}