---
title: Git 基础操作
date: "2027-01-01"
tags: [Git, 学习笔记]
---

## 从修改到推送

```text
工作区
  ↓ git add
暂存区
  ↓ git commit
本地仓库
  ↓ git push
远程仓库
```

## 查看改动和提交记录

- `git status` 查看哪些文件改过、哪些已经暂存、哪些还没被 Git 跟踪。
- `git diff` 查看已跟踪文件中还没暂存的改动。
- `git diff --staged` 查看已经暂存、准备提交的改动。
- `git log --oneline --graph` 每条提交显示一行，左边的线条表示分支和合并关系。

## 撤销修改

**改乱了，想放弃刚才的修改**

先用 `git diff 文件名` 看，确认这些改动都不要了，再执行 `git restore 文件名`。它会用暂存区的版本覆盖工作区里的文件，**尚未暂存的改动会丢失**。

比如改完第一遍就执行了 `git add`，接着又改了一遍。这时执行 `git restore 文件名`，第一遍的修改还在，第二遍的修改会丢掉。

**多暂存了一个文件**

`git restore --staged 文件名` 取消暂存，保留工作区里的修改。

**刚提交完，发现漏了一个文件或写错了提交说明**

漏了文件就先用 `git add 文件名` 补上，再执行 `git commit --amend --no-edit`，沿用原来的提交说明。

改提交说明用 `git commit --amend -m "新说明"`。这条命令也会把已经暂存的改动一起提交，所以最好先看一下 `git diff --staged`。

`--amend` 会生成一条新提交，替换上一条。已经推送到共享分支的提交，通常用后续提交来修正。

## 新建和合并分支

比如要给学生信息加一个姓名字段，可以从 `main` 切出一个分支来改。

```bash
git switch main
git switch -c feat-student-name
```

在新分支上改完代码、测试并提交后，再切回 `main` 合并。

```bash
git switch main
git merge feat-student-name
```

合并成功后，用 `git branch -d feat-student-name` 删除这个本地分支。

## 同步远程分支

`git pull` 会先执行 `git fetch` 获取远程更新。当前分支能直接快进时，分支指针往前移就行。如果本地和远程各有新提交，怎么处理取决于参数和配置。

- `git pull --no-rebase` 用 merge 合并两边的提交。
- `git pull --rebase` 把本地独有的提交依次重新应用到远程分支的最新提交之后。
- `git pull --ff-only` 只允许快进。两边的历史已经分叉时，命令会停下来。

`git push` 被拒绝时，先看报错。如果提示远程有本地还没有的提交，再同步分支。

## 日常开发

1. 用 `git status` 确认当前分支，看看有没有上次留下的改动。
2. 写代码，在本地跑测试。
3. 用 `git diff` 看改动，用 `git status` 检查有没有新增文件。
4. 用 `git add 文件名` 暂存要提交的文件。如果当前目录及其子目录的改动都要提交，可以用 `git add .`。
5. 用 `git diff --staged` 检查一遍，再执行 `git commit -m "给学生信息添加姓名字段"`。
6. 用 `git push` 推送到远程仓库。
