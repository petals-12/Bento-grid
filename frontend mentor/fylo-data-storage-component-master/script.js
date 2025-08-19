

    const used = 815;
    const total = 1000;
    const progressBar = document.getElementById('progress-bar');
    const percent = (used / total) * 100;
    progressBar.style.width = percent + '%';
 