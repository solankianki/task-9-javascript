function performSplit(){

    const numbers = parseFloat(document.getElementById('number').value);
    const splits = parseInt(document.getElementById('splits').value);
    const resultsDiv = document.getElementById('results');
    const visualSplits = document.getElementById('visualSplits');

    if(isNaN(numbers)||isNaN(splits)||splits <= 0){
        alert("Please enter a valid number");
        return;
    }

    visualSplits.innerHTML = '';

    const colors = [
                '#0066FF', '#FF0066', '#FF6600', '#00FF66', 
                '#6600FF', '#FFFF00', '#FF0000', '#00FFFF',
                '#FF00FF', '#66FF00', '#0066CC', '#CC6600'
            ];

    const baseValue = Math.floor(numbers/splits);
    const remainder = numbers % splits;
    
    const values = [];
    for(let i=0;i<splits;i++)
    {
        values.push(baseValue);
    }

    for(let i =0;i<remainder;i++)
    {
        values[i] +=1;
    }

    const sortedValues = [...values].sort((a,b) => b-a);

    const total = numbers;

    sortedValues.forEach((value,index) => {
        const div = document.createElement('div');
        div.className='split-div';

        const widthPercent = (value/total)* 100;
        div.style.width = widthPercent + '%';

        div.style.backgroundColor = colors[index % colors.length];

        const displayValue = value % 1 === 0 ? value : value.toFixed(2)

        div.textContent = displayValue;

        visualSplits.appendChild(div);
    });

    resultsDiv.style.display = 'block';
}
document.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSplit();
            }
        });