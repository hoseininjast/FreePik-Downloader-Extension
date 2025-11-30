# FreePik Downloader Extension

> a Chrome extension that help you find images link and download them
>
> It's just for free images , and you don't use it for premium images

## Installing

1. Enable developer mode in chrome extensions
2. build a source with `npm run zip` or grab it from package directory
3. install the package in chrome

## Developing

run the command

```shell
$ npm run install && npm run dev
```

### Chrome Extension Developer Mode

1. set your Chrome browser 'Developer mode' up
2. click 'Load unpacked', and select `/build` folder

### Normal FrontEnd Developer Mode

1. access `http://0.0.0.0:3000/`

## Packing

After the development of your extension run the command

```shell
$ npm run build
```

Now, the content of `build` folder will be the extension ready to be used.

---
Thanks to [create-chrome-ext](https://github.com/guocaoyi/create-chrome-ext) for project structure
