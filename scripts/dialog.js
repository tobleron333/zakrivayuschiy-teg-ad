const memoryDialog = document.querySelector(".dialog");
const openMemoryDialogButton = document.querySelector(".save-button");

openMemoryDialogButton.addEventListener("click", () => {
  memoryDialog.showModal();
});
