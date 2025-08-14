// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from "vscode";

// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
export function activate(context: vscode.ExtensionContext) {
  console.log("MMS Image Assistance 扩展已激活！");

  // 创建图片悬停提供器 - 支持多种文件类型
  const supportedLanguages = [
    "typescript",
    "javascript",
    "typescriptreact",
    "javascriptreact",
  ];

  supportedLanguages.forEach((language) => {
    const hoverProvider = vscode.languages.registerHoverProvider(
      { scheme: "file", language: language },
      {
        provideHover(document, position, token) {
          try {
            // 获取当前行的文本
            const line = document.lineAt(position.line).text;

            // 使用正则表达式匹配 getUrl({ id: '...' }) 模式
            const getUrlRegex =
              /getUrl\s*\(\s*\{\s*id\s*:\s*['"`]([^'"`]+)['"`]\s*\}\s*\)/;
            const match = line.match(getUrlRegex);

            if (match) {
              const id = match[1];
              const imageUrl = `https://mms.img.susercontent.com/${id}`;

              // 创建悬停内容，使用纯 Markdown 格式
              const hoverContent = new vscode.MarkdownString();

              // 添加标题
              hoverContent.appendMarkdown(`**🖼️ MMS 图片预览**\n\n`);

              // 添加ID信息
              hoverContent.appendMarkdown(`**ID:** \`${id}\`\n\n`);

              // 添加图片（使用纯 Markdown 图片语法）
              hoverContent.appendMarkdown(`![MMS Image](${imageUrl})\n\n`);

              // 添加链接
              hoverContent.appendMarkdown(`[🔗 查看原图](${imageUrl})\n\n`);

              // 设置悬停内容为可信内容
              hoverContent.isTrusted = true;

              console.log(`显示悬停预览，ID: ${id}, URL: ${imageUrl}`);
              return new vscode.Hover(hoverContent);
            }
          } catch (error) {
            console.error("悬停提供器错误:", error);
          }

          return null;
        },
      }
    );

    context.subscriptions.push(hoverProvider);
  });

  // 显示激活消息
  vscode.window.showInformationMessage(
    "MMS Image Assistance 扩展已激活！悬停预览功能已启用。"
  );
}

// This method is called when your extension is deactivated
export function deactivate() {}
