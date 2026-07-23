// script.js
document.addEventListener('DOMContentLoaded', () => {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const contentDiv = document.getElementById('content');
    const tabContainer = document.querySelector('.tab-container');
    const modalContent = document.querySelector('.modal-content');
    const audioElements = {
        audio1: document.getElementById('audio1'),
        audio2: document.getElementById('audio2'),
        audio3: document.getElementById('audio3'),
        audio4: document.getElementById('audio4')
    };

    Object.values(audioElements).forEach(audio => {
        audio.loop = true;
    });

    const tabData = {
        tab1: {
            text: `<p>Gods are rarely born out of accidents; as a historian, I should know. Typically, there is an act of particular valor or resolve that enables one to ascend to the rank of a Demigod.</p>
<br>
<p>However, very rarely, a feeling so strong can emerge that demonstrates the same force of will as the traditional criteria, one that will propel an individual to godhood through less conventional means. Yukionna is my personal favorite example of this phenomenon. She has no followers, no supporters of any kind, and yet was able to ascend with ease.</p>
<br>
<p>My account of her history comes from a lengthy interview performed using necromancy. (I stand by my methods.)</p>
<br>
<p>She was never a physical person like you and I; she was always trapped inside of this cursed weapon, held hostage by someone very wicked. While we don't know exactly *how* she left this creator's possession, we believe she played a deceptive trick, demonstrating very early on her cunning.</p>
<br>
<p>She traded hands a number of times, being bought and sold, gifted and stolen, before being given to a relatively inexperienced elementalist. With this individual, she found love for the first time, bonding in a way that neither had felt prior. The elementalist was, in essence, the end of her bloodline.</p>
<br>
<p>Regrettably, she was separated from Yukionna's cage during a tragic incident in Barovia. Yukionna was left behind on Lunar Island with a trusted confidant, unaware of what ultimately happened to her lover. Some time later, she was made aware that her last wielder, Hyoketsu Kryo, had passed away in a duel with Strahd von Zarovich. Mournful at her loss, she finally made efforts to free herself from her cage, managing to regain limited freedom in the "real world". She could leave the Orb she possesses for several minutes at a time and use her powerful ice magic as she sees fit.</p>
<br>
<p>This is where the events of history collide with our shared reality. Once the veil went up, Yukionna became a de facto guardian for me and the others residing on the Northeast stretch of Lunar Island. She did this, still not yet a god, but merely a powerful spirit.</p>
<br>
<p>That is, until a body, seemingly Hyoketsu's, was sent deep into the Northeast territory to retrieve the staff. Yukionna took a physical form, begging the hostile to stop, but she pressed onward. Finally, she had to strike, freezing the attacker in solid ice before letting it shatter into pieces. All in all, there wasn't much of a battle; it was pretty decisively in favor of Yukionna.</p>
<br>
<p>But she did not like winning. She wept for hours, then screamed, screamed so loud everyone on the island could hear. And in a blinding light, the orb had shattered, and her physical form had become permanent. We believe this to be the moment she *actually* ascended to godhood, fueled and enraged by her love for the very person she had to kill.</p>
<br>
<p>In the days following her ascension, I was able to have a brief discussion with her to document much of what has been said. I also worked with our more magically inclined individuals to ask the assailant's spirit some questions to fill in the gaps.</p>
<br>
<p>Take a look at the snow outside our... "homes" (if you can call them that). It hasn't stopped snowing for years; it's as if she has hidden herself away. Is it out of shame, or out of some twisted fear?</p>
<br>
<br>
<br>
<s>Shielded by her frigid hands, you are advised to go Northeast.</s>`,
            audioSrc: 'apart.mp3',
            theme: 'yukionna-theme'
        },
        tab2: {
            text: `<p>you are that which i cannot see</p>
<p>when we think of you,</p>
<p>the light of our moon shines,</p>
<p>pointing the way forward</p>
<br>
<p>our threads intertwined,</p>
<p>i keep my hands on the rope</p>
<p>and walk one step at a time</p>
<p>towards our glorious future</p>
<br>
<p>when this new moon ends,</p>
<p>when we can see its light again,</p>
<p>can you open my eyes for me?</p>
<p>can i see you again?</p>
<br>
<br>
<br>
<s>Guided by her stars, you are advised to go North.</s>`,
            audioSrc: 'past.mp3',
            theme: 'athena-theme'
        },
        tab3: {
            text: `<p>For a long stretch of time, we had been aware that "the gods" (a categorization we have since moved past) stopped listening to us. This, unsurprisingly, left a lot of the more devout population frightened for their collective future.</p>
<br>
<p>At the time, I was not a part of that population, but I lived in a small commune where I was surrounded by them. Most of the other residents worshipped the Northern Lights (a relatively obscure pantheon, whose names I cannot recall). I watched as they became increasingly worried by the lack of a response to their semi-frequent rituals. Personally, I always considered the rituals a farce, coincidental at best (as they lined up conveniently with the change of the seasons).</p>
<br>
<p>Veira, unlike the others, took to maintaining the commune. She didn't seem particularly affected by the loss in divine support- though, She may have just been better at hiding it. When the abundant rain dried up, She would water the plants and harvest the crops. If there was a storm coming, She would shelter and assist the elderly. For going on a little over a year, She was the only one keeping our community together. She never was frustrated at doing all of the work; would you get out of bed if you were grieving like these people were?</p>
<br>
<p>That isn't to say she never had assistance; I continued to do my share of our collective work, and over time, others chipped in again as per usual. They slowly began to move past their old rituals, finding new ways to think about their lives together.</p>
<br>
<p>It was about to change months. We were in the middle of the winter, our coldest one yet. She went deep into the corridors under our shared living space (seeking to insulate from the cold outside) and found something odd; a room that was barricaded. This is strange, because we didn't barricade rooms (as we were short on space). But, we also did not thoroughly investigate the corridors after a warning came from our elders during a prayer.</p>
<br>
<p>An unusual machine was kept in this room. It was spherical in form and seemed to react to our presence, glowing and emitting brilliant hues of color facing each of us as She brought more and more to investigate. Her, always the fearless one, approached the machine to see what its function was, when it shattered.</p>
<br>
<p>Our blood splattered across the room as a roaring abomination crawled out of the space where the machine sat. Furthermore, the machine transformed Her, seemingly turning Her into an abomination as well, but She did not seem disturbed at all. She had never demonstrated any arcane talents before, but as if it were Her first time, She was able to slay the abomination without a single scratch.</p>
<br>
<p>Something was radiant about Her in those early moments. It felt like She had been imbued with a divine power, and to hear Her describe it, one could only think She felt it too.</p>
<br>
<p>And just as She said, we returned to the surface to see rain pouring from the sky. The cold had subsided, and the plants were able to thrive again. That is why I believe in Her; because I saw who She was with my own eyes. Through our support, we have allowed Veira to sustain the power She was granted by the machine.</p>
<br>
<p>We are fortunate to live in a time where our heroes walk the Material Plane. Though I am saddened by Veira's extended absence, I know it is to protect us from the dangers I could not ever hope to understand.</p>
<br>
<p>p.s. This has gotten me interested in trying to find out more about the Northern Lights I mentioned early in this message. I'll send more as soon as I can.</p>
<br>
<br>
<br>
<s>Held tightly in her arms, you are advised to stay here.</s>`,
            audioSrc: 'primal.mp3',
            theme: 'veira-theme'
        },
        tab4: {
            text: `<s>You are not advised to go East. He will not be there.</s>`,
            audioSrc: 'forgotten.mp3',
            theme: 'him-theme'
        }
    };

    function applyTheme(theme) {
        document.body.className = theme;
        tabContainer.className = `tab-container ${theme}`;
        contentDiv.className = `content ${theme}`;
        modalContent.className = `modal-content ${theme}`;
    }

    // Modal close handler
    const modal = document.getElementById('modal');
    const closeModal = document.getElementById('closeModal');
    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    // Set initial content (tab3 - Veira)
    contentDiv.innerHTML = tabData.tab3.text;
    applyTheme(tabData.tab3.theme);
    // Set audio source and play
    audioElements.audio3.src = tabData.tab3.audioSrc;
    audioElements.audio3.play().catch(e => console.log('Audio play failed:', e));

    // Tab click handler
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            tabButtons.forEach(btn => btn.classList.remove('active'));
            // Add active to clicked
            button.classList.add('active');

            // Get tab id from button id
            const tabId = button.id;
            const data = tabData[tabId];

            // Update content
            contentDiv.innerHTML = data.text;

            // Apply theme with fade effect
            applyTheme(data.theme);

            // Fade out/in audio tracks
            Object.entries(audioElements).forEach(([key, audio]) => {
                if (key === `audio${tabId.replace('tab', '')}`) {
                    if (data.audioSrc) {
                        audio.volume = 0;
                        audio.src = data.audioSrc;
                        audio.play().catch(e => console.log('Audio play failed:', e));
                        let vol = 0;
                        const fadeIn = setInterval(() => {
                            vol += 0.05;
                            audio.volume = Math.min(vol, 1);
                            if (vol >= 1) clearInterval(fadeIn);
                        }, 50);
                    }
                } else {
                    const fadeOut = () => {
                        if (audio.volume > 0.01) {
                            audio.volume = Math.max(0, audio.volume - 0.05);
                            setTimeout(fadeOut, 50);
                        } else {
                            audio.pause();
                            audio.volume = 1;
                        }
                    };
                    fadeOut();
                }
            });
        });
    });
});
