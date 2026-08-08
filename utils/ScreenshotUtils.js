// utils/ScreenshotUtils.js

import fs from 'fs';
import path from 'path';

class ScreenshotUtils {
    constructor(page) {
        this.page = page;
        this.defaultFolder = 'screenshots';
    }

    /**
     * Create folder if it does not exist.
     * @param {string} folderPath
     */
    createFolder(folderPath) {
        if (!fs.existsSync(folderPath)) {
            fs.mkdirSync(folderPath, { recursive: true });
        }
    }

    /**
     * Returns timestamp in yyyyMMdd_HHmmss format.
     * @returns {string}
     */
    getTimestamp() {
        const now = new Date();

        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');

        const hour = String(now.getHours()).padStart(2, '0');
        const minute = String(now.getMinutes()).padStart(2, '0');
        const second = String(now.getSeconds()).padStart(2, '0');

        return `${year}${month}${day}_${hour}${minute}${second}`;
    }

    /**
     * Generates automatic screenshot name.
     * @param {string} prefix
     * @returns {string}
     */
    generateName(prefix = 'Screenshot') {
        return `${prefix}_${this.getTimestamp()}.png`;
    }

    /**
     * Capture a normal screenshot.
     * @param {string} fileName
     * @returns {Promise<string>}
     */
    async takeScreenshot(fileName = 'Screenshot.png') {

        const folder = path.join(this.defaultFolder, 'normal');

        this.createFolder(folder);

        const filePath = path.join(folder, fileName);

        await this.page.screenshot({
            path: filePath,
            fullPage: true
        });

        return filePath;
    }

    /**
     * Capture failure screenshot.
     * @param {string} testName
     * @returns {Promise<string>}
     */
    async takeFailureScreenshot(testName = 'Failure') {

        const folder = path.join(this.defaultFolder, 'failures');

        this.createFolder(folder);

        const fileName = `${testName}_${this.getTimestamp()}.png`;

        const filePath = path.join(folder, fileName);

        await this.page.screenshot({
            path: filePath,
            fullPage: true
        });

        return filePath;
    }

    /**
     * Capture timestamp screenshot.
     * @param {string} prefix
     * @returns {Promise<string>}
     */
    async takeTimestampScreenshot(prefix = 'Execution') {

        const folder = path.join(this.defaultFolder, 'timestamp');

        this.createFolder(folder);

        const fileName = this.generateName(prefix);

        const filePath = path.join(folder, fileName);

        await this.page.screenshot({
            path: filePath,
            fullPage: true
        });

        return filePath;
    }

    /**
     * Capture screenshot in custom folder.
     * @param {string} folderName
     * @param {string} fileName
     * @returns {Promise<string>}
     */
    async takeCustomFolderScreenshot(folderName, fileName = 'Screenshot.png') {

        const folder = path.join(this.defaultFolder, folderName);

        this.createFolder(folder);

        const filePath = path.join(folder, fileName);

        await this.page.screenshot({
            path: filePath,
            fullPage: true
        });

        return filePath;
    }

    /**
     * Capture screenshot with automatically generated name.
     * @param {string} folderName
     * @param {string} prefix
     * @returns {Promise<string>}
     */
    async takeAutoNamedScreenshot(folderName = 'custom', prefix = 'Auto') {

        const folder = path.join(this.defaultFolder, folderName);

        this.createFolder(folder);

        const fileName = this.generateName(prefix);

        const filePath = path.join(folder, fileName);

        await this.page.screenshot({
            path: filePath,
            fullPage: true
        });

        return filePath;
    }
}

export default ScreenshotUtils;