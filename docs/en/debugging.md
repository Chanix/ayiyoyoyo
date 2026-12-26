---
layout: doc
---

# Debugging Method {#debugging}

ayiyoyoyo provides debugging experiences consistent with web development.

## Debug mode

Debugging features are available only in **ayiyoyoyoKit.exe**. When launched with `ayiyoyoyo.exe`, it is in production mode and does not provide debugging tools.

Launching a mini-app with ayiyoyoyoKit automatically opens:

- A terminal window displaying run logs and error messages
- Browser Developer Tools (DevTools)

## Terminal window

The terminal window displays underlying debugging information for ayiyoyoyo.

## DevTools

DevTools is the primary tool for debugging frontend code, consistent with Chrome's developer tools.

### How to open

- **Automatic opening**: When launching with ayiyoyoyoKit
- **Manual opening**: Running a mini-app with ayiyoyoyoKit, right-clicking on the page, and selecting "Inspect"

### Common features

- **Console**: View `console.log`, execute JS
- **Elements**: View and modify DOM
- **Network**: View network requests
- **Sources**: Breakpoint debugging

For more tips, see [Chrome DevTools documentation](https://developer.chrome.com/docs/devtools?hl=zh-cn).

## Refresh and Restart

- **Refresh the page**: Right-click on the page and select "Refresh"
- **Restart the mini-app**: Modify `appchip.json`, or make major code changes, then close the window and restart

