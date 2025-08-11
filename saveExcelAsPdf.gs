function savepdfToDrives() {
  const currentDate = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'dd/MM/yyyy hh:mm:ss');
  Logger.log(currentDate);

  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  const spreadsheetId = spreadsheet.getId();
  const sheet = spreadsheet.getActiveSheet();
  Logger.log(spreadsheetId);

  const pdfBlob = exportSheetAsPDF(spreadsheetId, spreadsheet.getName(), sheet.getSheetId());
  Logger.log(pdfBlob);

  // Save to Kiwamitech/submissions/
  const targetFolder = DriveApp.getFolderById("1WqeFOxt92MOwmYOjvWZmOowM1rLhB6PZ");
  console.log(targetFolder.getName());
  if (!targetFolder) throw new Error("Target folder not found");

  targetFolder.createFile(pdfBlob);
}


function exportSheetAsPDF(spreadsheetId, fileName, sheetId) {
  const params = {
    exportFormat: 'pdf',
    format: 'pdf',
    size: 'A4',
    portrait: 'true',
    fitw: 'true',
    sheetnames: 'false',
    printtitle: 'false',
    pagenumbers: 'false',
    gridlines: 'false',
    fzr: 'false',
    gid: sheetId
  };

  const paramString = Object.keys(params).map(key => `${key}=${params[key]}`).join('&');

  const url = `https://docs.google.com/spreadsheets/d/${spreadsheetId}/export?${paramString}`;

  const response = UrlFetchApp.fetch(url, {
    headers: {
      'Authorization': 'Bearer ' + ScriptApp.getOAuthToken()
    }
  });

  return response.getBlob().setName(`${fileName}_${Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd hh:mm:ss')}.pdf`);
}



