// File Download

// Step by step process to handle file download scenario:

// 1. launch the url
// 2. wait for "download" event to appear on the page without using await
// const downloadResult = page.waitForEvent("download")

// 3. Identify and click on the element which is responsible for generation 
// of "download" event on the page

// 4. We can store the final result of the "download" event in a variable
// const download = await downloadResult

// 5. By using the path module we can generate the path to store the downloaded file

// 6. Donwload - suggestedFilename() - Will return the filename of the downloaded file
// 7. saveAs(path) - Save the downloaded file to the path that you have given

// 8. Validate if the same filename is available inside the download folder or not

import {test, expect} from '@playwright/test'
import path from 'path'

test("Handling file download scenarios", async ({page})=>{
    await page.goto("https://demoqa.com/upload-download")

    const downloadResult = page.waitForEvent("download")
    console.log(downloadResult);
    
    await page.locator("#downloadButton").click()

    const download = await downloadResult
    console.log(download);
    

    // "C:\Users\pkroy\OneDrive\Pictures\PWTSOctMor26\tests"

    console.log(__dirname)

    const downloadDir = await path.join(__dirname, "../downloads")
    console.log(downloadDir);

    // Get the file name of the downloaded file
    // suggestedFilename() - Return the downloaded file name

    const fileName = await download.suggestedFilename()
    console.log(fileName);

    const filePath = await path.join(downloadDir, fileName)
    console.log(filePath);
    
    await download.saveAs(filePath)

    await expect(filePath).toContain("sampleFile.jpeg")
    
})

// Object
// Class / Inhertance