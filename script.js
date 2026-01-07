     let historyData = JSON.parse(localStorage.getItem('cycleHistory')) || [];

    // 2. Render history on page load
    window.onload = renderHistory;

    function calculateAndSave() {
        const dateInput = document.getElementById('last-date').value;
        const cycleDays = parseInt(document.getElementById('cycle-length').value);

        if (!dateInput) {
            alert("Please select a valid date!");
            return;
        }

        // Calculate Next Date
        let lastDateObj = new Date(dateInput);
        let nextDateObj = new Date(dateInput);
        nextDateObj.setDate(lastDateObj.getDate() + cycleDays);

        // Format for display
        const options = { month: 'short', day: 'numeric', year: 'numeric' };
        const formattedNext = nextDateObj.toLocaleDateString(undefined, options);

        // Update main display
        document.getElementById('prediction').innerText = formattedNext;

        // Save to Array
        const newEntry = {
            id: Date.now(),
            start: dateInput,
            next: formattedNext
        };
        
        historyData.push(newEntry);
        
        // Save to Browser Memory
        localStorage.setItem('cycleHistory', JSON.stringify(historyData));

        // Refresh List
        renderHistory();
    }

    function renderHistory() {
        const list = document.getElementById('history-list');
        list.innerHTML = ""; // Clear current UI

        // Loop through array (reversed to show newest at top)
        historyData.slice().reverse().forEach((item) => {
            const li = document.createElement('li');
            li.innerHTML = `
                <div>
                    <strong>Started:</strong> ${item.start}<br>
                    <small>Next: ${item.next}</small>
                </div>
                <button class="del-btn" onclick="deleteEntry(${item.id})">Delete</button>
            `;
            list.appendChild(li);
        });
    }

    function deleteEntry(id) {
        // Filter out the item with the matching ID
        historyData = historyData.filter(item => item.id !== id);
        
        // Update LocalStorage
        localStorage.setItem('cycleHistory', JSON.stringify(historyData));
        
        // Refresh List
        renderHistory();
    }