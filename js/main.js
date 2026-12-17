
let issee = false;

const userLanguage = navigator.language || navigator.userLanguage;

seeMore(true)//介绍
if (userLanguage.startsWith('zh')) setFootText("zh")
else setFootText("en")
//广告
// class AdLoader {
// 	initAd(url) {
// 		return new Promise((resolve, reject) => {
// 			const script = document.createElement('script');
// 			script.src = url;
// 			script.onload = () => resolve();
// 			script.onerror = () => reject(new Error(`Script load error: ${url}`));
// 			document.head.append(script);
// 		});
// 	}

// 	loadAds(appid) {
// 		this.initAd(`https://linkad.oss-accelerate.aliyuncs.com/linkad2.1.js?appid=${appid}`)
// 		.then(() => {
// 			loadFeedAd(null, "linkadId", "220px");
// 		})
// 		.catch(error => console.error(error));
// 	}
// }
// const adLoader = new AdLoader();
// adLoader.loadAds("adp-app-4638360438");// v720.naxclow.com adSolt: 1146744564
// adLoader.loadAds("adp-app-8238070876");// page.naxclow.com adSolt: 4807330544
// adLoader.loadAds("adp-app-1336963003");// v1.qianguiwulian.com adSolt: 2965380232
// adLoader.loadAds("adp-app-1530013410");// download.naxclowyun.com/ adSolt: 9963248449
// adLoader.loadAds("adp-app-3208411320");// view.naxclow.com.cn/

function setFootText(lang) {
	// 头部内容
	if (lang == "zh") document.getElementsByTagName('title').innerText = '下载';
	document.getElementById('company').innerText = lang == "zh" ? '广州钱柜物联科技有限公司' : 'Guangzhou Qiangui IoT Technology Co., Ltd.';
	
	// 介绍
	document.getElementById('ab').innerText = lang == "zh" ? "应用介绍" : "App Description";
	
	//按钮
	document.getElementById('appstoredown').innerText = lang == "zh" ? "APP Store下载" : "APP Store Download";
	document.getElementById('googledown').innerText = lang == "zh" ? "Google Play下载" : "Google Play Download";
	document.getElementById('addown').innerText = lang == "zh" ? "安卓官网下载" : "Android Download";
	
	//广告提示
	document.getElementById('dongads').innerText = lang == "zh" ? "声明：页面广告与本产品无关" : "Notice: The ads on this page are not related to this product.";
	
	//查看更多
	// document.getElementsByClassName('details_item_a')[0].innerText = lang == "zh" ? "查看详细信息" : "See deleted"
	
	//版本信息
	let titleArr;
	if (lang == "zh") titleArr = ["版本","更新日期","需要 Android","下载","内容评级","权限","发布日期","提供方"]
	else titleArr = ["Version","Update Date","Requires Android","Download","Content Rating","Permissions","Release Date","Provided by"]
	let titlelList = document.getElementsByClassName('footTitle')
	// console.log("setFootText", titlelList, titleArr);
	for (let i=0; i<titlelList.length; i++) {
		titlelList[i].innerText = titleArr[i]
		// console.log("forEach", titlelList[i].innerText);
	}
	
	let textArr;
	if (lang == "zh") textArr = ["2.5.4", "2024年10月25日", "6.0 及更高版本", "1,000,000+ 次下载", "适合 18+ 了解详情", "查看详细信息","2021年12月14日", "广州钱柜物联科技有限公司"]
	else textArr = ["2.5.4", "Oct 25, 2024", "6.0 and up", "1,000,000+ downloads", "Rated for 18+ Learn more", "View details", "Dec 14, 2021", "Guangzhou Qiangui IoT Technology Co., Ltd."]
	let textList = document.getElementsByClassName('vision_item_tips')
	// console.log("setFootText", textList, textArr);
	for (let i=0; i<textList.length; i++) {
		textList[i].innerHTML = textArr[i]
		// console.log("forEach", textList[i].innerText);
	}
	
	//数据安全
	document.getElementById('security').innerText = lang == "zh" ? "数据安全" : "Data safety"
	document.getElementsByClassName('details_title')[0].innerText = lang == "zh" ? "安全始于了解开发者如何收集和共享您的数据。数据隐私和安全措施可能因您的使用情况、所在地区和年龄而异。开发者提供了此信息，并可能随时间更新。" : "Safety starts with understanding how developers collect and share your data. Data privacy and security practices may vary based on your use, region, and age. The developer provided this information and may update it over time."

	let securityArr;
	if (lang == "zh") securityArr = ["不与第三方共享数据","详细了解开发者如何声明共享","此应用程序可能会收集以下数据类型","照片和视频","数据在传输过程中加密","数据无法删除"]
	else securityArr = ["No data shared with third parties","Learn more about how developers declare sharing","This app may collect these data types","Photos and videos","Data is encrypted in transit","Data can’t be deleted"]
	let securityList = document.getElementsByClassName('data_security_p')
	// console.log("setFootText", securityList, securityArr);
	for (let i=0; i<securityList.length; i++) {
		securityList[i].innerHTML = securityArr[i]
		// console.log("forEach", securityList[i].innerText);
	}
	// document.getElementsByClassName('details_item_a')[0].innerText = lang == "zh" ? "查看详细信息" : "See deleted"
}

//获取那个端
function getOS() {
	var userAgent = navigator.userAgent,
		platform = navigator.platform,
		macOS = /Macintosh/.test(navigator.userAgent) && !/Windows.*Mac OS X/.test(navigator.userAgent),
		ios = /iPhone|iPad|iPod/.test(userAgent) || (macOS && /Mac Intel/.test(navigator.userAgent)),
		android = /android/.test(userAgent.toLowerCase()),
		isTrident = /Trident\//.test(navigator.userAgent),
		isGecko = /Gecko\//.test(navigator.userAgent);
	
	if (isTrident) {
		let imgs = document.getElementsByClassName("scroll_img")
		console.log("ww", navigator.userAgent, imgs);
		for (let i=0; i<imgs.length; i++) {
			imgs[i].style = "width: -ms-available;";
		}
	}
	if (isGecko) {
		let imgs = document.getElementsByClassName("scroll_img")
		console.log("eee", navigator.userAgent, imgs);
		for (let i=0; i<imgs.length; i++) {
			imgs[i].style = "width: -moz-available;";
		}
	}
	
	if (platform.toLowerCase() === 'win32') return 'Windows';
	if (macOS) return 'MacOS';
	if (ios) return 'iOS';
	if (android) return 'Android';
	if (/Linux/.test(platform)) {
		if (/Android/.test(userAgent)) return 'Android';
		else return 'Linux';
	}
	return 'Windows';//Unknown OS
}
let platform = getOS()
// if (platform == "iOS" || platform == "MacOS") document.getElementById('android').href = "https://apps.apple.com/cn/app/v720/id1596096449";
if (platform == "iOS" || platform == "MacOS") document.getElementById('googlePlay').style = "display: none;";
if (platform == "Android" || platform == "Windows" || platform == "Linux") document.getElementById('apple').style = "display: none;";

function todataSecurity() {
	window.location.href = "https://play.google.com/store/apps/datasafety?id=com.naxclow.v720"
}
//查看更多
function seeMore(bool) {
	if (!bool) issee = !issee
	if (userLanguage.startsWith('zh')) {
		document.getElementById('aboutText').innerHTML = !issee ? 'V720是一款专为家庭用户设计的监控视频服务应用，旨在为家庭提供高效、安全的监控服务，帮助用户在快节奏的生活中提升对家庭安全……' : 'V720是一款专为家庭用户设计的监控视频服务应用，旨在为家庭提供高效、安全的监控服务，帮助用户在快节奏的生活中提升对家庭安全的关注与管理。通过该应用，用户可以轻松实现实时视频直播监控，随时随地查看家庭环境。'
		+'</br>'
		+'V720的主要功能描述：'
		+'</br>&nbsp;&nbsp;&nbsp;&nbsp;'
		+'1、实时直播监控：用户可以通过手机、平板或电脑实时查看家庭各监控点的视频画面。提供高清画质，确保画面清晰可见。'
		+'</br>&nbsp;&nbsp;&nbsp;&nbsp;'
		+'2、历史录像回放：支持用户随时回放过去的监控录像，方便查找特定事件或异常情况。用户可按时间、日期筛选回放内容。'
		+'</br>&nbsp;&nbsp;&nbsp;&nbsp;'
		+'3、智能报警系统：内置智能移动侦测功能，当监控区域内有异常活动时，应用会自动发送通知或报警。用户可自定义报警设置，如敏感区域、时间段等。'
		+'</br>&nbsp;&nbsp;&nbsp;&nbsp;'
		+'4、多设备支持：V720可同时支持多台摄像头及多个用户设备的实时监控。用户可通过一个账户管理所有连接的监控设备。'
		+'</br>&nbsp;&nbsp;&nbsp;&nbsp;'
		+'5、远程控制和设置：用户可以通过应用远程调节摄像头的视角、清晰度等设置。支持云存储功能，方便用户查看重要视频资料。';
		
		document.getElementById('see').innerText = !issee ? '更多' : '收起';
	} else {
		document.getElementById('aboutText').innerHTML = !issee ? 'V720 is a surveillance video service application designed for home users, aiming to provide efficient and safe surveillance services for families, helping users to improve their attention to family safety in a fast-paced life...' : 'V720 is a surveillance video service application designed for home users, aiming to provide efficient and safe surveillance services for families, helping users to improve their attention to and management of family safety in a fast-paced life. Through this application, users can easily achieve real-time video live monitoring and view their home environment anytime and anywhere.'
		+'</br>'
		+'Main function description of V720: '
		+'</br>&nbsp;&nbsp;&nbsp;&nbsp;'
		+'1. Real-time live monitoring: Users can view the video images of various surveillance points in the home in real time through mobile phones, tablets or computers. Provide high-definition picture quality to ensure clear and visible images.'
		+'</br>&nbsp;&nbsp;&nbsp;&nbsp;'
		+'2. Historical video playback: Support users to replay past surveillance videos at any time to facilitate the search for specific events or abnormal situations. Users can filter playback content by time and date.'
		+'</br>&nbsp;&nbsp;&nbsp;&nbsp;'
		+'3. Intelligent alarm system: Built-in intelligent motion detection function, when there is abnormal activity in the monitoring area, the application will automatically send notifications or alarms. Users can customize alarm settings, such as sensitive areas, time periods, etc.'
		+'</br>&nbsp;&nbsp;&nbsp;&nbsp;'
		+'4. Multi-device support: V720 can simultaneously support real-time monitoring of multiple cameras and multiple user devices. Users can manage all connected surveillance devices through one account.'
		+'</br>&nbsp;&nbsp;&nbsp;&nbsp;'
		+'5. Remote control and settings: Users can remotely adjust the camera\'s viewing angle, clarity and other settings through the app. Supports cloud storage function, which makes it convenient for users to view important video materials.';
		
		document.getElementById('see').innerText = !issee ? 'More' : 'Pack up';
	}
}


let lefts = 0
function funLeft() {
	const w = document.getElementById('scroll_box');
	let wLong = w.scrollWidth - w.clientWidth
	if (w.scrollLeft == 0) {
		lefts = 4
	} else {
		// console.log("scroll_box0 ", w.scrollLeft, parseInt((lefts*0.25)*wLong), lefts)
		if (w.scrollLeft != parseInt((lefts*0.25)*wLong)) {
			lefts = parseInt((w.scrollLeft/wLong)/0.25)
			if (lefts == 0) lefts = 4
		} else --lefts
	} 
	w.scrollLeft = (lefts*0.25)*wLong
	// console.log("scroll_box", w.clientWidth, (lefts*0.25), w.scrollWidth, w.scrollWidth-w.clientWidth, w.scrollLeft)
}
function funRight() {
	const w = document.getElementById('scroll_box');
	let wLong = w.scrollWidth - w.clientWidth
	if (w.scrollLeft == 0) {
		++lefts
	} else {
		console.log("scroll_box0 ", w.scrollLeft, parseInt((lefts*0.25)*wLong), lefts)
		if (w.scrollLeft != parseInt((lefts*0.25)*wLong)) {
			lefts = parseInt((w.scrollLeft/wLong)/0.25)
			if (lefts == 4) lefts = 0
			else  ++lefts
			console.log("scroll_box0 ", lefts)
		} else {
			if (lefts == 4) lefts = 0
			else  ++lefts
		} 
	}
	if (lefts == 0) w.scrollLeft = (lefts*0.25)*wLong
	else {
		let i = lefts - 1
		console.log("lefts, i", lefts, i);
		let timer = setInterval(()=> {
			i = (i + 0.1)
			i = Number(i.toFixed(1))
			if (lefts < i) return clearInterval(timer)
			console.log("setInterval lefts, i", lefts, i);
			w.scrollLeft = (i*0.25)*wLong
		},50)
	}
	// console.log("scroll_box", w.clientWidth, (lefts*0.25), w.scrollWidth, w.scrollWidth-w.clientWidth, w.scrollLeft)
}
