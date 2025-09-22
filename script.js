// Data for posts
const posts = [
  {
    id: 'post1',
    title: 'How to Learn HTML',
    date: '2025-09-18',
    image: 'images/post1.png',
    content: `<p>HTML is the backbone of web pages. Start with the basic structure &lt;!doctype&gt;, &lt;html&gt;, &lt;head&gt; and &lt;body&gt;.</p>
              <p>Practice by building small pages and reading documentation. Use semantic tags like &lt;article&gt; and &lt;nav&gt;.</p>`
  },
  {
    id: 'post2',
    title: 'CSS Tricks for Beginners',
    date: '2025-09-10',
    image: 'images/post2.png',
    content: `<p>CSS controls the look of web pages. Learn the box-model, flexbox, and grid for layout. Experiment with colors and typography.</p>
              <p>Use developer tools to inspect and tweak styles live.</p>`
  },
  {
    id: 'post3',
    title: 'JavaScript: First Steps',
    date: '2025-08-28',
    image: 'images/post3.png',
    content: `<p>JavaScript adds interactivity. Start with variables, functions, and DOM manipulation.</p>
              <p>Try to build simple features like a comment form or toggles to practice.</p>`
  }
];

const postsContainer = document.getElementById('posts');
const template = document.getElementById('post-template');
const searchInput = document.getElementById('search');
const navList = document.getElementById('nav-list');

function renderPosts(filterId){
  postsContainer.innerHTML = '';
  const list = filterId && filterId !== 'all' ? posts.filter(p=>p.id===filterId) : posts;
  list.forEach((p)=>{
    const node = template.content.cloneNode(true);
    node.querySelector('.post').dataset.id = p.id;
    node.querySelector('.post-image').src = p.image;
    node.querySelector('.post-image').alt = p.title;
    node.querySelector('.post-title').textContent = p.title;
    node.querySelector('.post-meta').textContent = p.date;
    node.querySelector('.post-content').innerHTML = p.content;

    // Comments
    const commentsList = node.querySelector('.comments-list');
    const form = node.querySelector('.comment-form');
    const storageKey = `comments_${p.id}`;
    let saved = JSON.parse(localStorage.getItem(storageKey)||'[]');

    function renderComments(){
      commentsList.innerHTML = '';
      saved.forEach((c, idx)=>{
        const li = document.createElement('li');
        li.innerHTML = `<strong>${escapeHtml(c.name)}</strong>
                        <div>${escapeHtml(c.message)}</div>
                        <button class="delete-btn">Delete</button>`;
        li.querySelector('.delete-btn').addEventListener('click', ()=>{
          if (confirm("Are you sure you want to delete this comment?")) {
          saved.splice(idx,1);
          localStorage.setItem(storageKey, JSON.stringify(saved));
          renderComments()}
        });
        commentsList.appendChild(li);
      });
    }
    renderComments();

    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const name = form.elements['name'].value.trim();
      const message = form.elements['message'].value.trim();
      if(!name||!message) return;
      const comment = {name,message,ts:Date.now()};
      saved.push(comment);
      localStorage.setItem(storageKey, JSON.stringify(saved));
      renderComments();
      form.reset();
    });

    postsContainer.appendChild(node);
  });
}

// Simple nav handling
navList.addEventListener('click', (e)=>{
  const a = e.target.closest('a[data-post]');
  if(!a) return;
  e.preventDefault();
  const postId = a.dataset.post;
  document.querySelectorAll('#nav-list a').forEach(x=>x.classList.remove('active'));
  a.classList.add('active');
  renderPosts(postId);
});

// Search
searchInput.addEventListener('input', ()=>{
  const q = searchInput.value.toLowerCase().trim();
  if(!q){ renderPosts('all'); return; }
  const matched = posts.filter(p=> (p.title + p.content).toLowerCase().includes(q) );
  postsContainer.innerHTML = '';
  matched.forEach(p=>{
    const node = template.content.cloneNode(true);
    node.querySelector('.post-image').src = p.image;
    node.querySelector('.post-image').alt = p.title;
    node.querySelector('.post-title').textContent = p.title;
    node.querySelector('.post-meta').textContent = p.date;
    node.querySelector('.post-content').innerHTML = p.content;
    postsContainer.appendChild(node);
  });
});

// Share helper
function share(platform){
  const url = encodeURIComponent(location.href);
  const text = encodeURIComponent(document.title);
  if(platform==='twitter') window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`,'_blank');
  if(platform==='facebook') window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`,'_blank');
  if(platform==='linkedin') window.open(`https://www.linkedin.com/shareArticle?mini=true&url=${url}`,'_blank');
}

// small helper
function escapeHtml(str){
  return str.replace(/[&<>"]/g, (c)=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' }[c]));
}

// initial render
renderPosts('all');
