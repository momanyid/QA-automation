function updateRAGCell() {
  const sheet = SpreadsheetApp.getActiveSheet();
  const cell = sheet.getRange('C2:F2');
  
  // Get the current text in the cell
  const ragText = cell.getValue().toString().toLowerCase();
  
  // Apply background color based on text
  if (ragText.includes('red')) {
    cell.setBackground('#ff0000'); // Red
    cell.setFontColor('#ff0000'); // Red
  } else if (ragText.includes('amber') || ragText.includes('yellow')) {
    cell.setBackground('#ffa500'); // Orange/Amber
    cell.setFontColor('#ffa500'); // Orange/Amber
  } else if (ragText.includes('green')) {
    cell.setBackground('#00ff00'); // Green
    cell.setFontColor("#00ff00");
  }
  
 
}

function onEdit(e) {
  if (e.range.getA1Notation() === 'C2') {
    updateRAGCell();
  }
}
