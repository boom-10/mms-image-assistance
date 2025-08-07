// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from "vscode";
import * as path from "path";
import * as fs from "fs";

// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
export function activate(context: vscode.ExtensionContext) {
  // Use the console to output diagnostic information (console.log) and errors (console.error)
  // This line of code will only be executed once when your extension is activated
  console.log('Congratulations, your extension "mmsImage" is now active!');

  // Register a simple test command that should always be available
  const testCommandDisposable = vscode.commands.registerCommand(
    "mmsImage.test",
    () => {
      vscode.window.showInformationMessage("MMS 扩展测试命令已激活！");
    }
  );

  // Register the hello world command
  const helloWorldDisposable = vscode.commands.registerCommand(
    "mmsImage.helloWorld",
    () => {
      // The code you place here will be executed every time your command is executed
      // Display a message box to the user
      vscode.window.showInformationMessage(
        "Hello World from MMS Image Assistance!"
      );
    }
  );

  // Register command to analyze current image file
  const analyzeImageDisposable = vscode.commands.registerCommand(
    "mmsImage.analyzeImage",
    async () => {
      const editor = vscode.window.activeTextEditor;
      if (!editor) {
        vscode.window.showWarningMessage("请先打开一个图像文件");
        return;
      }

      const document = editor.document;
      const fileName = path.basename(document.fileName);
      const fileExtension = path.extname(fileName).toLowerCase();

      // Check if it's an image file
      const imageExtensions = [
        ".jpg",
        ".jpeg",
        ".png",
        ".gif",
        ".bmp",
        ".webp",
        ".svg",
      ];
      if (!imageExtensions.includes(fileExtension)) {
        vscode.window.showWarningMessage("当前文件不是图像文件");
        return;
      }

      // Show image analysis information
      const fileSize = fs.statSync(document.fileName).size;
      const fileSizeKB = (fileSize / 1024).toFixed(2);

      const analysisInfo = `图像分析结果：
文件名: ${fileName}
文件大小: ${fileSizeKB} KB
文件类型: ${fileExtension.toUpperCase()}
文件路径: ${document.fileName}`;

      vscode.window.showInformationMessage(analysisInfo);
    }
  );

  // Register command to optimize image
  const optimizeImageDisposable = vscode.commands.registerCommand(
    "mmsImage.optimizeImage",
    async () => {
      const editor = vscode.window.activeTextEditor;
      if (!editor) {
        vscode.window.showWarningMessage("请先打开一个图像文件");
        return;
      }

      const document = editor.document;
      const fileName = path.basename(document.fileName);
      const fileExtension = path.extname(fileName).toLowerCase();

      // Check if it's an image file
      const imageExtensions = [
        ".jpg",
        ".jpeg",
        ".png",
        ".gif",
        ".bmp",
        ".webp",
      ];
      if (!imageExtensions.includes(fileExtension)) {
        vscode.window.showWarningMessage("当前文件不是可优化的图像文件");
        return;
      }

      // Show optimization suggestions
      const optimizationTips = `图像优化建议：
1. 使用 WebP 格式可以显著减小文件大小
2. 对于照片，建议使用 JPEG 格式，质量设置为 80-85%
3. 对于图标和简单图形，建议使用 PNG 格式
4. 考虑使用现代图像格式如 AVIF 获得更好的压缩效果
5. 确保图像尺寸适合使用场景，避免过大的图像文件`;

      vscode.window.showInformationMessage(optimizationTips);
    }
  );

  // Register command to generate image metadata
  const generateMetadataDisposable = vscode.commands.registerCommand(
    "mmsImage.generateMetadata",
    async () => {
      const editor = vscode.window.activeTextEditor;
      if (!editor) {
        vscode.window.showWarningMessage("请先打开一个图像文件");
        return;
      }

      const document = editor.document;
      const fileName = path.basename(document.fileName);
      const fileExtension = path.extname(fileName).toLowerCase();

      // Check if it's an image file
      const imageExtensions = [
        ".jpg",
        ".jpeg",
        ".png",
        ".gif",
        ".bmp",
        ".webp",
        ".svg",
      ];
      if (!imageExtensions.includes(fileExtension)) {
        vscode.window.showWarningMessage("当前文件不是图像文件");
        return;
      }

      // Generate metadata template
      const metadataTemplate = `<!-- 图像元数据 -->
<img src="${fileName}" 
     alt="图像描述" 
     title="图像标题"
     width="auto" 
     height="auto"
     loading="lazy"
     decoding="async">
`;

      // Create a new document with the metadata
      const metadataDocument = await vscode.workspace.openTextDocument({
        content: metadataTemplate,
        language: "html",
      });

      await vscode.window.showTextDocument(metadataDocument);
      vscode.window.showInformationMessage("已生成图像元数据模板");
    }
  );

  // Add all disposables to the context
  context.subscriptions.push(testCommandDisposable);
  context.subscriptions.push(helloWorldDisposable);
  context.subscriptions.push(analyzeImageDisposable);
  context.subscriptions.push(optimizeImageDisposable);
  context.subscriptions.push(generateMetadataDisposable);
}

// This method is called when your extension is deactivated
export function deactivate() {}
