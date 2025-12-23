const experienceSection = document.getElementById("experience-section")
const educationSection = document.getElementById("education-section")
const skillsContainer = document.getElementById("skills-container")

document.getElementById("add-experience").onclick = () => {
  const div = document.createElement("div")
  div.className = "experience-item"
  div.innerHTML = `
    <h4 contenteditable="true">Job Title</h4>
    <p contenteditable="true">Company Name | Year</p>
    <p contenteditable="true">• Responsibility one</p>
    <p contenteditable="true">• Responsibility two</p>
  `
  experienceSection.appendChild(div)
}

document.getElementById("add-education").onclick = () => {
  const div = document.createElement("div")
  div.className = "education-item"
  div.innerHTML = `
    <h4 contenteditable="true">Degree</h4>
    <p contenteditable="true">College / University | Year</p>
    <p contenteditable="true">• Description</p>
  `
  educationSection.appendChild(div)
}

document.getElementById("add-skill").onclick = () => {
  const span = document.createElement("span")
  span.className = "skill-tag"
  span.contentEditable = true
  span.innerText = "New Skill"
  skillsContainer.appendChild(span)
}

document.getElementById("download-btn").onclick = () => {
  const { jsPDF } = window.jspdf
  const pdf = new jsPDF("p", "pt", "a4")
  const resume = document.getElementById("resume")

  html2canvas(resume, { scale: 2 }).then(canvas => {
    const imgData = canvas.toDataURL("image/png")
    const imgWidth = 595
    const imgHeight = (canvas.height * imgWidth) / canvas.width
    pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight)
    pdf.save("Resume.pdf")
  })
}
