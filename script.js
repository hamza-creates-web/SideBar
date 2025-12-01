// firsly we have to select the 3 things..
// 1- sidebar-toggle
// 2- sidebar
// 3- close-btn

const toggle = document.querySelector('.sidebar-toggle');
const sidebar = document.querySelector('.sidebar')
const closeButton = document.querySelector('.close-btn')

// now i have to add the event listener click to the sidebar-toggle...
toggle.addEventListener('click',function()
{
  // if(sidebar.classList.contains('show-sidebar'))
  // {
  //   sidebar.classList.remove('show-sidebar')
  // }
  // else{
  //   sidebar.classList.add('show-sidebar')
  // }

  // now using the toggle case...
  sidebar.classList.toggle('show-sidebar')
})

// now we need to check the close button functionality..
closeButton.addEventListener('click',function()
{
  sidebar.classList.remove('show-sidebar')
})