const { test, expect } = require('@playwright/test');
const topmate='https://topmate.io/vinodh_kumar_r10/';
const udemy='https://www.udemy.com/user/vinodh-kumarr/';

test('portfolio loads with the portrait, local fonts, resume, and no layout overflow', async ({page,request},testInfo)=>{
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  await page.goto('/');
  await expect(page).toHaveTitle(/Vinodh Kumar R/);
  await expect(page.getByRole('heading',{level:1})).toContainText('Websites.');
  await expect.poll(()=>page.locator('.portrait-cutout').evaluate(img=>img.complete&&img.naturalWidth>0)).toBe(true);
  await page.evaluate(()=>document.fonts.ready);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  const resume=await request.get('/VinodhKumar_Resume.pdf');expect(resume.status()).toBe(200);
  expect(resume.headers()['content-type']).toContain('application/pdf');
  expect(errors).toEqual([]);
  await page.screenshot({path:testInfo.outputPath('hero-start.png'),scale:'css'});
});

test('portrait grows, moves, and settles into the next chapter on scroll',async({page},testInfo)=>{
  await page.goto('/');
  await expect(page.locator('.portrait-cutout')).toBeVisible();
  const portrait=page.locator('.story-portrait');
  const initial=await portrait.boundingBox();
  const distance=await page.locator('.portrait-story').evaluate(el=>el.offsetHeight-innerHeight);
  await page.evaluate(y=>scrollTo({top:y,behavior:'instant'}),distance*.46);
  await expect.poll(async()=> (await portrait.boundingBox()).width).toBeGreaterThan(initial.width*1.2);
  const enlarged=await portrait.boundingBox();
  await page.screenshot({path:testInfo.outputPath('hero-expanded.png'),scale:'css'});
  await page.evaluate(y=>scrollTo({top:y,behavior:'instant'}),distance*.88);
  await expect.poll(async()=> (await portrait.boundingBox()).width).toBeLessThan(enlarged.width*.75);
  await expect.poll(()=>page.locator('.story-bio').evaluate(el=>getComputedStyle(el).opacity)).toBe('1');
  const settled=await portrait.boundingBox();expect(settled.x).toBeLessThan(initial.x);
  await expect(page.locator('.story-intro')).toHaveAttribute('inert','');
  await page.screenshot({path:testInfo.outputPath('hero-settled.png'),scale:'css'});
});

test('ambient particles render behind content and become static for reduced motion',async({page})=>{
  await page.goto('/');
  const fields=page.locator('canvas.ambient-particles');
  await expect(fields).toHaveCount(2);
  await expect.poll(()=>fields.first().evaluate(canvas=>{
    if (!canvas.width || !canvas.height) return false;
    const data=canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data;
    return data.some((value,index)=>index%4===3&&value>0);
  })).toBe(true);
  expect(await fields.first().evaluate(canvas=>getComputedStyle(canvas).pointerEvents)).toBe('none');

  await page.emulateMedia({reducedMotion:'reduce'});
  await expect(page.locator('.portrait-story')).toHaveClass(/story-static/);
  await expect(fields.first()).toHaveAttribute('data-playback','paused');
  expect(await fields.first().evaluate(async canvas=>{
    await new Promise(resolve=>setTimeout(resolve,100));
    const before=canvas.toDataURL();
    await new Promise(resolve=>setTimeout(resolve,180));
    return canvas.toDataURL()===before;
  })).toBe(true);
});

test('work details, service previews, teaching photo, and education scores stay clear',async({page,request})=>{
  await page.goto('/');
  await expect(page.locator('#projects a')).toHaveCount(0);
  await expect(page.locator('.work-card-details')).toHaveCount(3);
  await expect(page.locator('.earlier-projects article')).toHaveCount(3);
  if (page.viewportSize().width <= 760) expect(await page.locator('.work-card-details').first().evaluate(el=>getComputedStyle(el).display)).toBe('block');
  await expect(page.locator('.build-network-node')).toHaveCount(5);
  await expect(page.locator('.build-network-detail')).toContainText('Interfaces, APIs & application code');
  await page.getByRole('button',{name:'Explore Security'}).click();
  await expect(page.locator('.build-network-detail')).toContainText('Cloud security & controls');
  await expect(page.locator('.build-network-detail')).toContainText('Prisma Cloud');
  await page.getByRole('button',{name:'Explore Data',exact:true}).click();
  await expect(page.locator('.build-network-detail')).toContainText('Oracle DB');
  await page.getByRole('button',{name:'Explore Cloud',exact:true}).click();
  await expect(page.locator('.build-network-detail')).toContainText('Terraform');
  await page.getByRole('button',{name:/Web apps & dashboards/}).click();
  await expect(page.locator('.build-network-detail')).toContainText('Interfaces, APIs & application code');
  await page.getByRole('button',{name:/AI assistants & automation/}).click();
  await expect(page.locator('.build-network-detail')).toContainText('Assistants & automation');
  await page.locator('.learning-photo').scrollIntoViewIfNeeded();
  await expect.poll(()=>page.locator('.learning-photo img').evaluate(img=>img.complete&&img.naturalWidth>0)).toBe(true);
  await expect(page.locator('#instructor video')).toHaveAttribute('poster','/media/guest-lecture-still.jpg');
  expect((await request.get('/media/guest-lecture-still.jpg')).status()).toBe(200);
  expect(await page.locator('.education-ledger strong').first().evaluate(el=>parseFloat(getComputedStyle(el).fontSize))).toBeLessThanOrEqual(17);
  expect(await page.locator('.portrait-stage>.ambient-particles').evaluate(el=>getComputedStyle(el).getPropertyValue('--particle-line-strength').trim())).toBe('0');
  await page.getByRole('button',{name:'Switch to dark theme'}).click();
  expect(await page.locator('.portrait-stage>.ambient-particles').evaluate(el=>getComputedStyle(el).getPropertyValue('--particle-line-strength').trim())).toBe('.15');
  await page.getByRole('button',{name:/Business & portfolio websites/}).click();
  await expect(page.locator('.build-network-node')).toHaveCount(5);
});

test('services route enquiries to the right project type and commercial links are connected',async({page})=>{
  await page.goto('/');
  await expect(page.getByRole('link',{name:'Book a session on Topmate'})).toHaveAttribute('href',topmate);
  await expect(page.getByRole('link',{name:'Visit my Udemy profile'})).toHaveAttribute('href',udemy);
  await page.getByRole('button',{name:/Web apps & dashboards/}).click();
  await expect(page.locator('#service-1')).toContainText('Customer portals');
  await expect(page.locator('.service-item').nth(1)).toHaveCSS('opacity','1');
  await page.getByRole('button',{name:/AI assistants & automation/}).click();
  await expect(page.locator('.service-item').nth(2)).toHaveCSS('opacity','1');
  await expect(page.locator('#service-2')).toContainText('repeated tasks');
  await page.getByRole('button',{name:/Web apps & dashboards/}).click();
  await page.locator('#service-1').getByRole('link',{name:'Discuss a project'}).click();
  await expect(page.getByRole('combobox',{name:'I’m looking for'})).toHaveValue('Web application or dashboard');
  await expect(page).toHaveURL(/#contact$/);
});

test('theme persists and the menu supports keyboard dismissal and section navigation',async({page})=>{
  await page.goto('/');
  await page.getByRole('button',{name:'Switch to dark theme'}).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  await page.reload();await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  await page.getByRole('button',{name:'Open menu'}).click();
  await expect(page.getByRole('dialog',{name:'All sections'})).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog',{name:'All sections'})).not.toBeVisible();
  await expect(page.getByRole('button',{name:'Open menu'})).toBeFocused();
  await page.getByRole('button',{name:'Open menu'}).click();
  await page.getByRole('navigation',{name:'All sections',exact:true}).getByRole('link',{name:/Topmate/}).click();
  await expect(page).toHaveURL(/#mentoring$/);
  await expect(page.getByRole('dialog',{name:'All sections'})).not.toBeVisible();
});

test('reduced motion provides a normal reading flow and readable later sections',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');
  await expect(page.locator('.portrait-story')).toHaveClass(/story-static/);
  expect(await page.locator('.portrait-stage').evaluate(el=>getComputedStyle(el).position)).toBe('relative');
  expect(await page.locator('.story-portrait').evaluate(el=>getComputedStyle(el).transform)).toBe('none');
  expect(await page.locator('.work-preview-motion').first().evaluate(el=>getComputedStyle(el).opacity)).toBe('1');
  await page.locator('#services').scrollIntoViewIfNeeded();
  await expect(page.getByRole('heading',{name:/Freelance web & AI work/})).toBeVisible();
  expect(await page.locator('#services [data-reveal]').first().evaluate(el=>getComputedStyle(el).opacity)).toBe('1');
  await page.locator('#mentoring').scrollIntoViewIfNeeded();
  await expect(page.locator('#mentoring .session-options a')).toHaveCount(3);
  await expect(page.locator('#mentoring .session-options a').last()).toBeVisible();
  expect(await page.locator('#mentoring .session-options a').last().evaluate(el=>getComputedStyle(el).opacity)).toBe('1');
});

test('experience, profile details, media, and teaching clip remain accessible',async({page})=>{
  await page.goto('/');
  for(const id of ['skills','instructor','certifications','awards']){
    await expect(page.locator('#'+id)).toBeVisible();
    await expect(page.locator('#'+id)).not.toHaveAttribute('open','');
  }
  await page.getByRole('group',{name:'Employers'}).getByRole('button',{name:/Deloitte/}).click();
  await expect(page.locator('.career-detail')).toContainText('OCSF');
  await page.getByRole('button',{name:'Read all contributions'}).click();
  await expect(page.locator('.career-detail')).toContainText('Cognito');
  await expect(page.locator('#skills')).toBeVisible();
  await page.getByRole('group',{name:'Skill categories'}).getByRole('button',{name:'Explore AI',exact:true}).click();
  await expect(page.locator('#network-skills-panel')).toContainText('LoRA/PEFT');
  await page.getByRole('group',{name:'Skill categories'}).getByRole('button',{name:'Explore Web & apps',exact:true}).click();
  await expect(page.locator('#network-skills-panel')).toContainText('Web Technologies');
  await expect(page.locator('#skills')).toHaveCount(1);
  await expect(page.locator('#profile #skills')).toHaveCount(0);
  await expect(page.locator('#certifications .credential-library')).toBeVisible();
  await page.getByRole('button',{name:'View AWS ML Associate',exact:true}).click();
  await expect(page.getByRole('dialog',{name:'AWS ML Associate'})).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#education')).toBeVisible();
  await expect(page.locator('.education-ledger')).toContainText('CGPA 9.37');
  await expect(page.locator('#awards')).toBeVisible();
  await page.getByRole('button',{name:'View Leader of Today Award',exact:true}).click();
  await expect(page.getByRole('dialog',{name:'Leader of Today Award'})).toBeVisible();
  await page.keyboard.press('Escape');
  await page.getByRole('button',{name:'Watch a teaching clip'}).click();
  await expect(page.getByRole('dialog',{name:'C programming guest lecture'})).toBeVisible();
  await expect(page.locator('.teaching-dialog video')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog',{name:'C programming guest lecture'})).not.toBeVisible();
});

test('project enquiry validates and sends the chosen service with the message',async({page})=>{
  let submitted='';
  await page.route('https://script.google.com/**',route=>{submitted=route.request().postData()||'';return route.fulfill({status:200,body:'ok'});});
  await page.goto('/');
  await page.getByRole('button',{name:'Send project enquiry'}).click();
  await expect(page.getByText('Please enter your name.',{exact:true})).toBeVisible();
  expect(submitted).toBe('');
  await page.getByRole('combobox',{name:'I’m looking for'}).selectOption('AI assistant or integration');
  await page.getByRole('textbox',{name:'Your name',exact:true}).fill('Test Visitor');
  await page.getByRole('textbox',{name:'Email address',exact:true}).fill('visitor@example.com');
  await page.getByRole('textbox',{name:'A little about your project'}).fill('I would like an assistant for my public documentation.');
  await page.getByRole('button',{name:'Send project enquiry'}).click();
  await expect(page.getByRole('status')).toContainText('Your message has been sent.');
  expect(submitted).toContain('AI assistant or integration');
  expect(submitted).toContain('visitor@example.com');
});

test('portfolio assistant still sends questions through the same-origin API',async({page})=>{
  await page.route('**/api/chatbot',route=>route.fulfill({json:{reply:'Vinodh builds websites, AWS pipelines, and AI assistants.'}}));
  await page.goto('/');await expect(page.getByRole('button',{name:"Open Vinodh's portfolio assistant"})).toContainText('Ask Vinodh’s assistant');
  await expect(page.getByRole('button',{name:"Open Vinodh's portfolio assistant"}).locator('svg')).toBeVisible();
  await page.getByRole('button',{name:"Open Vinodh's portfolio assistant"}).click();
  await expect(page.locator('.chat-header-title')).toHaveText('Ask Vinodh');
  await expect(page.locator('.chat-header .chat-avatar img')).toHaveAttribute('src','/media/profile.jpeg');
  await expect(page.getByRole('link',{name:'Email Vinodh'})).toHaveAttribute('href',/^mailto:/);
  await expect(page.getByRole('button',{name:'Minimize chat'})).toBeVisible();
  await page.getByPlaceholder("Ask about Vinodh's work...").fill('What does Vinodh build?');
  await page.getByRole('button',{name:'Send message',exact:true}).click();
  await expect(page.getByText('Vinodh builds websites, AWS pipelines, and AI assistants.',{exact:true})).toBeVisible();
  await expect.poll(()=>page.locator('.chat-conversation').evaluate(el=>Math.abs(el.scrollHeight-el.clientHeight-el.scrollTop))).toBeLessThan(3);
  await page.getByRole('button',{name:'Minimize chat'}).click();
  await expect(page.locator('.chat-window')).toHaveClass(/is-minimized/);
  await page.getByRole('button',{name:'Restore chat'}).click();
  await expect(page.getByPlaceholder("Ask about Vinodh's work...")).toBeVisible();
  await page.getByRole('button',{name:'Close chat'}).click();
  await expect(page.getByRole('dialog',{name:'Close this assistant thread? Your questions and answers will be cleared.'})).toBeVisible();
  await page.getByRole('button',{name:'Cancel'}).click();
  await expect(page.locator('.chat-conversation')).toBeVisible();
});

test('career guidance prompt opens the correct Topmate booking path',async({page})=>{
  let apiCalls=0;
  await page.route('**/api/chatbot',route=>{apiCalls++;return route.fulfill({json:{reply:'Incorrect fallback answer'}});});
  await page.goto('/');
  await page.getByRole('button',{name:"Open Vinodh's portfolio assistant"}).click();
  await page.getByRole('button',{name:'How can I book career guidance?'}).click();
  await expect(page.getByRole('link',{name:topmate,exact:true})).toHaveAttribute('href',topmate);
  await expect(page.locator('.chat-conversation')).toContainText('choose a session, and select an available time');
  const quickAnswers=[
    ['Can Vinodh build a website or web app for me?','freelance website, web app, and AI projects'],
    ['What AI projects does Vinodh take on?','assistants, integrations, and automation'],
    ['What has Vinodh built at Oracle and Deloitte?','At Oracle'],
    ['Where can I find his Udemy courses?','Udemy instructor profile'],
    ['Where is his YouTube channel?','has not been provided yet'],
    ['What career guidance does Vinodh offer?',topmate],
    ['Which certifications has he earned?','Oracle Cloud Infrastructure Certified Architect Associate'],
    ['What awards has he received?','Leader of Today Award'],
    ['Does Vinodh give guest lectures?','Dr. N.G.P. Institute of Technology'],
    ['What is his current role?','Associate Advanced Services Engineer'],
    ['What is Vinodh’s education and CGPA?','9.37'],
    ['How many years did Vinodh work at Deloitte?','1 year and 6 months'],
    ['What is his primary cloud platform?','AWS'],
    ['Where is his LinkedIn profile?','linkedin.com/in/vinodhkumar-r/'],
    ['Does Vinodh have the OCI Architect Associate certification?','2026 badge'],
  ];
  for(const [question,answer] of quickAnswers){
    await page.getByPlaceholder("Ask about Vinodh's work...").fill(question);
    await page.getByRole('button',{name:'Send message'}).click();
    await expect(page.locator('.chat-conversation')).toContainText(answer);
  }
  expect(apiCalls).toBe(0);
});

test('later chapters visibly respond to scrolling and the footer stays compact',async({page},testInfo)=>{
  await page.goto('/');
  await page.addStyleTag({content:'html{scroll-behavior:auto!important}'});
  for(const [id,selector] of [['mentoring','.session-sheet'],['courses','.learning-cover'],['experience','.career-progress'],['instructor','.teaching-media']]){
    const bounds=await page.locator('#'+id).evaluate(el=>({top:el.getBoundingClientRect().top+scrollY,height:el.offsetHeight,viewport:innerHeight}));
    await page.evaluate(y=>scrollTo(0,y),bounds.top-bounds.viewport*.65);
    const target=page.locator(selector).first();
    await expect.poll(()=>target.evaluate(el=>getComputedStyle(el).transform)).not.toBe('none');
    const before=await target.evaluate(el=>getComputedStyle(el).transform);
    await page.evaluate(y=>scrollTo(0,y),bounds.top+bounds.height*.4-bounds.viewport*.25);
    await expect.poll(()=>target.evaluate(el=>getComputedStyle(el).transform)).not.toBe(before);
  }
  const footer=page.locator('.studio-footer');
  await footer.scrollIntoViewIfNeeded();
  await expect(footer.getByRole('link',{name:'Vinodh Kumar R'})).toHaveAttribute('href','#home');
  await expect(footer.getByRole('link',{name:'Email me',exact:false})).toHaveAttribute('href',/^mailto:/);
  expect((await footer.boundingBox()).height).toBeLessThan(450);
  expect(await footer.getByRole('link',{name:'Vinodh Kumar R'}).evaluate(el=>parseFloat(getComputedStyle(el).fontSize))).toBeLessThan(30);
  const footerWidth=(await footer.locator('.studio-wrap').boundingBox()).width;
  await expect.poll(async()=>(await footer.locator('.footer-rule').boundingBox()).width).toBeGreaterThan(footerWidth*.99);
  await page.screenshot({path:testInfo.outputPath('compact-footer.png'),scale:'css'});
  await footer.getByRole('link',{name:'Back to top'}).click();
  await expect(page).toHaveURL(/#home$/);
});

test('all main sections fit the viewport in light and dark themes',async({page},testInfo)=>{
  await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');
  for(const theme of ['light','dark']){
    if(theme==='dark')await page.getByRole('button',{name:'Switch to dark theme'}).click();
    for(const id of ['services','projects','mentoring','courses','experience','certifications','awards','contact']){
      await page.locator('#'+id).scrollIntoViewIfNeeded();
      expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
      if(['services','projects','mentoring','courses','contact'].includes(id))await page.locator('#'+id).screenshot({path:testInfo.outputPath(theme+'-'+id+'.png'),scale:'css',animations:'disabled',style:'.studio-header,.chat-launcher,.reading-progress,nextjs-portal{visibility:hidden!important}'});
    }
  }
});

test('3D network renders, changes camera, supports blueprint and reduced motion',async({page})=>{
  await page.goto('/');
  await page.locator('.build-window').scrollIntoViewIfNeeded();
  const stage=page.locator('.network-stage');
  await expect(stage).toHaveAttribute('data-ready','true',{timeout:20000});
  await expect(stage.locator('canvas')).toHaveCount(1);
  const overview=await stage.getAttribute('data-camera');
  await stage.getByRole('button',{name:'AI',exact:false}).click();
  await expect(stage).toHaveAttribute('data-view','ai');
  await expect.poll(()=>stage.getAttribute('data-camera')).not.toBe(overview);
  await expect(page.locator('.build-network-detail')).toContainText('Assistants & automation');
  await page.getByRole('button',{name:'Blueprint off',exact:true}).click();
  await expect(stage).toHaveAttribute('data-blueprint','true');
  await page.getByRole('button',{name:'Blueprint on',exact:true}).click();
  await page.getByRole('button',{name:'Overview',exact:false}).click();
  await expect(stage).toHaveAttribute('data-view','overview');
  await page.getByRole('button',{name:'Pause motion',exact:true}).click();
  await expect(page.getByRole('button',{name:'Resume motion',exact:true})).toHaveAttribute('aria-pressed','true');
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect(page.getByRole('button',{name:'Resume motion',exact:true})).toHaveCount(0);
  await page.waitForTimeout(200);
  const still=await stage.getAttribute('data-camera');
  await page.waitForTimeout(250);
  expect(await stage.getAttribute('data-camera')).toBe(still);
});

test('credential filters and award photographs retain access to all original media',async({page})=>{
  await page.goto('/');
  await page.addStyleTag({content:'html{scroll-behavior:auto!important}'});
  const catalog=page.locator('#certifications'),filters=catalog.getByRole('group',{name:'Filter credentials'});
  await expect(catalog.locator('.credential-record')).toHaveCount(14);
  await filters.getByRole('button',{name:'Google Cloud',exact:true}).click();
  await expect(catalog.locator('.credential-record')).toHaveCount(2);
  await expect(filters.getByRole('button',{name:'Google Cloud',exact:true})).toHaveAttribute('aria-pressed','true');
  await catalog.getByRole('button',{name:'Pause issuer strip'}).click();
  await expect(catalog.getByRole('button',{name:'Play issuer strip'})).toHaveAttribute('aria-pressed','true');
  await catalog.getByRole('button',{name:'Play issuer strip'}).click();
  await expect(catalog.locator('.credential-issuer-track')).toHaveCSS('animation-play-state','running');
  for(const [filter,count] of [['AWS',5],['Google Cloud',2],['Microsoft',1],['Oracle',2],['Security',2],['Design & programming',2],['All',14]]){
    await filters.getByRole('button',{name:filter,exact:true}).click();
    await expect(filters.getByRole('button',{name:filter,exact:true})).toHaveAttribute('aria-pressed','true');
    await expect(catalog.locator('.credential-record')).toHaveCount(count);
    for(const card of await catalog.locator('.credential-record').all()){
      await expect(card).toBeVisible();
      await expect(card).toHaveCSS('opacity','1');
    }
  }
  const snyk=catalog.getByRole('article',{name:'Snyk Certified Implementation Professional'});
  await expect(snyk).toBeVisible();
  await expect(snyk.locator('img')).toHaveCount(0);
  await expect(snyk.getByRole('button')).toHaveCount(0);
  const architect=catalog.getByRole('button',{name:'View Oracle Cloud Infrastructure Certified Architect Associate'});
  await expect(architect).toBeVisible();
  await expect(architect).toContainText('Certified Architect Associate');
  await expect.poll(()=>architect.locator('img').evaluate(img=>img.complete&&img.naturalWidth>0)).toBe(true);
  await architect.click();
  await expect(page.getByRole('dialog',{name:'Oracle Cloud Infrastructure Certified Architect Associate'}).locator('img')).toHaveAttribute('src','/media/oci-architect-associate-2026.png');
  await page.keyboard.press('Escape');
  for(const title of ['AWS ML Associate','Leader of Today Award','All Rounder Performer Award','Mani Magan Award','State III and District I in English Proficiency Test']){
    await page.getByRole('button',{name:`View ${title}`,exact:true}).click();
    const dialog=page.getByRole('dialog',{name:title,exact:true});
    await expect(dialog).toBeVisible();
    await expect.poll(()=>dialog.locator('img').evaluate(img=>img.complete&&img.naturalWidth>0)).toBe(true);
    await page.keyboard.press('Escape');
    await expect(dialog).not.toBeVisible();
  }
  const photo=page.locator('.award-photo').first();
  await photo.scrollIntoViewIfNeeded();
  const before=await photo.evaluate(el=>getComputedStyle(el).transform);
  await page.evaluate(()=>scrollBy(0,150));
  await expect.poll(()=>photo.evaluate(el=>getComputedStyle(el).transform)).not.toBe(before);
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect(photo).toHaveCSS('transform','none');
  await expect(page.locator('.award-photo')).toHaveCount(4);
  await expect(catalog.locator('.credential-issuer-track')).toHaveCSS('animation-name','none');
  await expect(catalog.getByRole('button',{name:'Pause issuer strip'})).toHaveCount(0);
});
