# 🚀 Quick Start - Push to GitHub

## Prerequisites
- GitHub account
- Git installed

## Step 1: Create GitHub Repository
1. Go to GitHub and create new repository: `codebyart-dwdm-simulator`
2. Choose Public or Private
3. **Don't** initialize with README (we have one)

## Step 2: Update Repository URLs
Replace `yourusername` with your GitHub username in:
- `package.json` → repository.url
- `README.md` → clone command

## Step 3: Initialize and Push
```bash
git init
git add .
git commit -m "Initial commit: DWDM Network Simulator"
git remote add origin https://github.com/YOURUSERNAME/codebyart-dwdm-simulator.git
git branch -M main
git push -u origin main
```

## Step 4: Enable GitHub Pages
1. Repository Settings → Pages
2. Source: **GitHub Actions**

## ✅ Live Site
After 2-3 minutes: `https://YOURUSERNAME.github.io/codebyart-dwdm-simulator/`

## 🔄 Future Updates
```bash
git add .
git commit -m "Update message"
git push
```
Or use `push-to-github.bat`

## 🐛 Troubleshooting
- **Build fails**: Check Actions tab for logs
- **Auth issues**: Use Personal Access Token instead of password
- **Site not updating**: Wait 2-3 minutes, clear browser cache
