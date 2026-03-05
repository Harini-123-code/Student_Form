function datas()
{
  var namee = document.getElementById("namee").value
  var coursee = document.getElementById("course").value
  var emaill = document.getElementById("email").value
  var agee = document.getElementById("age").value

  var genderSelected = document.querySelector('input[name="gender"]:checked')
  var genderr = genderSelected ? genderSelected.value : ""

  var table = document.querySelector("tbody")

  var row = document.createElement("tr")

  row.innerHTML =
      "<td>"+namee+"</td>"+
      "<td>"+agee+"</td>"+
      "<td>"+coursee+"</td>"+
      "<td>"+genderr+"</td>"+
      "<td>"+emaill+"</td>"+
      "<td><button class='delete-btn' onclick='deleteRow(event)'>Delete</button></td>"

  table.append(row)
}

function deleteRow(event)
{
    event.target.parentElement.parentElement.remove()
}