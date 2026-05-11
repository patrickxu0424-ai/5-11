// 簡單測驗功能
function checkAnswer(questionId, correctAnswer) {
    const selected = document.querySelector(`input[name="${questionId}"]:checked`);
    const result = document.getElementById(`${questionId}-result`);
    if (selected && selected.value === correctAnswer) {
        result.textContent = "正確！";
        result.style.color = "green";
    } else {
        result.textContent = "錯誤，請再試一次。";
        result.style.color = "red";
    }
}