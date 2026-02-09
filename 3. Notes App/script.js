const addBtn = document.querySelector("#addBtn");
const main = document.querySelector("#main");

addBtn.addEventListener("click", function () {
  addNote();
});
const saveNote = () => {
  const notes = document.querySelectorAll(".note textarea");
  // notes is a NodeList containing all the <textarea> elements inside .note divs.
  const data = [];
  notes.forEach((note) => {
    data.push(note.value);
  });
  if (data.length === 0) {
    localStorage.remove("notes");
  } else {
    // setItem(key, value)
    //   localStorage can only store strings, so if you're dealing with more complex data structures like arrays or objects, you need to convert them into a string format. JSON.stringify() does exactly that.
    localStorage.setItem("notes", JSON.stringify(data));
    //   const storedNotes = JSON.parse(localStorage.getItem("notes"));
    // console.log(storedNotes); // ["First note", "Second note", "Third note"]
  }
};

const addNote = (text = "") => {
  const note = document.createElement("div");
  note.classList.add("note");
  note.innerHTML = `
        <div class="tool">
            <i class="save fas fa-save"></i>
            <i class="trash fas fa-trash"></i>
        </div>
        <textarea>${text}</textarea>
    `;
  note.querySelector(".trash").addEventListener("click", function () {
    note.remove();
    saveNote();
  });
  note.querySelector(".save").addEventListener("click", function () {
    saveNote();
  });
  note.querySelector("textarea").addEventListener("focusout", function () {
    saveNote();
  });
  main.appendChild(note);
  saveNote();
};
(function () {
  const lsNotes = JSON.parse(localStorage.getItem("notes"));
  if (lsNotes === null) {
    addNote();
  } else {
    lsNotes.forEach((lsNotes) => {
      addNote(lsNotes);
    });
  }
  if (lsNotes.length === 0) {
    localStorage.removeItem("notes");
  } else {
    addNote();
  }
})();
