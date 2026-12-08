const fs = require("node:fs");
const path = require("node:path");

const filesDir = "./files";
const fileExtensions = ['.txt', '.csv', '.json', '.xml'];

fs.readdir(filesDir, (err, files) => {
	if (err) {
		console.log('No numbers for calculating');
	} else {
		const allowedFiles = files.filter(file => fileExtensions.includes(path.extname(file)));

		if (allowedFiles.length === 0) {
			console.log('No numbers for calculating');
			return;
		}

		let sumOfDigits = 0;
		let isDigitFound = false;
		let lastFile = allowedFiles[allowedFiles.length - 1];

		for (const file of allowedFiles) {
			const filePath = path.join(filesDir, file);

			fs.readFile(filePath, 'utf8', (err, data) => {
				if (!err) {
					const digits = data.match(/\d+/g) || [];

					if (digits.length > 0) {
						isDigitFound = true;
						digits.forEach(digit => {
							sumOfDigits += parseInt(digit);
						});
					}
				}
				
				if (file === lastFile) {
					console.log(isDigitFound ? `The sum of the numbers in the files: ${sumOfDigits}` : 'No numbers for calculating');
				}
			})
		}
	}
});
