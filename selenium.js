//Import the Builder class from selenium-webdriver
const {Builder} = require('selenium-webdriver');

// Function to open Google in chrome
async function openGoogleINChrome(){
    //Create a new Chrome Browser instance
    let driver = await new Builder().forBrowser('chrome').build();
    //Navigate to Google's homepage
    await driver.get('https://the-internet.herokuapp.com/login');

    // make the browser window maximized
    await driver.manage().window().maximize();

    //wait for 3 seconds
    await driver.sleep(3000);

    //find the username input filed using Xpath and enter tomsmith
    const usernameField = await driver.findElement( {xpath:'//*[@id="username"]'});
    await usernameField.sendKeys('tomsmith');
    

    //find the password input field using Xpath and enter SuperSecretPassword!
    const passwordField = await driver.findElement({xpath:'//*[@id="password"]'});
    await passwordField.sendKeys('SuperSecretPassword!');

    // find and click the login button using xpath
    const loginButton = await driver.findElement({xpath:'//*[@id="login"]/button'});
    await loginButton.click();

    // check if login was successful
    try {
            const successMessage = await driver.findElement({ css: '.flash.success'});
            console.log('Successfully logged in');
            await driver.takeScreenshot().then(
                function(image) {
                    require('fs').writeFileSync('login_success.png', image, 'base64');
                }
            );
    } catch (error) {
            console.log('Login failed');
            await driver.takeScreenshot().then(
                function(image) {
                    require('fs').writeFileSync('login_failed.png', image, 'base64');
                }
            );
    }

    // // find and click the Logout button using xpath
    // const logoutButton = await driver.findElement({xpath:'//*[@id="content"]/div/a'});
    // await logoutButton.click();

    // wait for 2 seconds to see the result
    await driver.sleep(2000);

    // //Close the browser
    // await driver.quit();
}

openGoogleINChrome();