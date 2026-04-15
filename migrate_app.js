const fs = require('fs');
const path = require('path');

function processDir(srcDir, destDir) {
  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
  }

  const items = fs.readdirSync(srcDir);

  for (const item of items) {
    const srcPath = path.join(srcDir, item);
    
    // Skip next.js specifics we don't need
    if (item === 'api' || item === 'fonts' || item === 'favicon.ico' || item === 'globals.css') continue;

    const destPath = path.join(destDir, item);
    
    if (fs.statSync(srcPath).isDirectory()) {
      processDir(srcPath, destPath);
    } else if (item === 'page.tsx') {
      const parentDirName = path.basename(srcDir);
      let newFileName = `${parentDirName}Page.tsx`;
      if (parentDirName === 'app') newFileName = 'HomePage.tsx';
      if (parentDirName === '(marketing)') newFileName = 'MarketingPage.tsx';
      
      const finalDestPath = path.join(destDir, newFileName);
      
      let content = fs.readFileSync(srcPath, 'utf8');
      
      // Basic React-Router migrations
      content = content.replace(/import Link from 'next\/link';?/g, "import { Link } from 'react-router-dom';");
      content = content.replace(/import Image from 'next\/image';?/g, "");
      content = content.replace(/<Image[^>]*src=\{([^}]+)\}[^>]*\/>/g, `<img src={$1} alt="" />`);
      content = content.replace(/<Image[^>]*src="([^"]+)"[^>]*\/>/g, `<img src="$1" alt="" />`);
      
      fs.writeFileSync(finalDestPath, content);
      console.log(`Migrated ${srcPath} to ${finalDestPath}`);
    } else if (srcPath.endsWith('.tsx') || srcPath.endsWith('.ts')) {
      let content = fs.readFileSync(srcPath, 'utf8');
      content = content.replace(/import Link from 'next\/link';?/g, "import { Link } from 'react-router-dom';");
      fs.writeFileSync(destPath, content);
    }
  }
}

const rootSrc = 'c:/Users/windows-11/Desktop/freelance_website/src/app';
const rootDest = 'c:/Users/windows-11/Desktop/freelance_website/frontend/src/pages';

processDir(rootSrc, rootDest);
