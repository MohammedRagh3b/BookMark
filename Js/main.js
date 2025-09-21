
var siteName=document.getElementById('siteName');
var siteUrl=document.getElementById('siteUrl');
var rowData=document.getElementById('rowData');


if(localStorage.getItem('sites') !=null){
    var siteList=JSON.parse(localStorage.getItem('sites'))
    display(siteList);

}else{

var siteList=[];
}



//Add Function

function addSite(){

   if(validateForm(siteName)&&validateForm(siteUrl)){

    site={
        name : siteName.value,
        url : siteUrl.value

    }
    siteList.push(site)
    clearSite();
    // console.log(siteList);
    localStorage.setItem('sites',JSON.stringify(siteList));

    display(siteList);

  }


    
}

 
//clean function

function clearSite(){
    siteName.value=null;
    siteUrl.value=null;
}



//add display function
 function display(arr){
    var cartona=``
    for(var i=0; i<arr.length ;i++){
        cartona+=`
        
        <tr>
      <th scope="row">${i+1}</th>
      <td>${arr[i].name}</td>
      <td> <a href="${arr[i].url}"><button class="btn my-custom-bg px-3 text-white "><i class="fa-solid fa-eye text-light pe-1"></i> Visit</button></a> </td>
      <td> <button class="btn btn-danger px-3" onclick="deleteSites(${i})"> <i class="fa-solid fa-trash text-light pe-1"></i> Delete</button></td>
    </tr>
        
        
        `
    }
    rowData.innerHTML=cartona;

 }



 //Delete Function


 function deleteSites(deleteIndex){
    siteList.splice(deleteIndex,1)
    localStorage.setItem('sites',JSON.stringify(siteList))
    display(siteList);
 }

 

 //Validate Function
 
function validateForm(element) {
  console.log(element.id);

  var regex={
    siteName:/^[\w]{3,30}\s?\w{0,20}$/,
    siteUrl:/^https?:\/\/(www\.)?[a-zA-Z0-9-]{2,}\.[a-z]{2,}(\/\S*)?$/
   
  }

  if(regex[element.id].test(element.value)){
    element.classList.add('is-valid');
    element.classList.remove('is-invalid');
    element.nextElementSibling.classList.add('d-none')

    return true;
  }
  else{
    element.classList.remove('is-valid');
    element.classList.add('is-invalid');
    element.nextElementSibling.classList.remove('d-none')

    return false;

  }
  

}

