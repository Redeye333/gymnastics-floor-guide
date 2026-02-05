export default function Home() {
  return (
    <>
      {/* Hero */}
      <div className="hero">
        <h1>🏅 Level Gold Floor Routine Guide</h1>
        <p>
          Your ultimate guide to nailing every move, getting the best scores, and
          shining on the floor! Made for gymnasts &amp; their biggest fans.
        </p>
        <span className="subtitle">For Level Gold Gymnasts &amp; Parents 💜</span>
      </div>

      {/* Navigation */}
      <nav>
        <a href="#toes">👣 Pointed Toes</a>
        <a href="#legs">🦵 Straight Legs</a>
        <a href="#landings">🎯 Landings</a>
        <a href="#music">🎵 Music</a>
        <a href="#scoring">🏆 Scoring</a>
      </nav>

      {/* Pointed Toes Section */}
      <section className="section" id="toes">
        <div className="container">
          <div className="section-header">
            <span className="emoji">👣</span>
            <h2>Perfect Pointed Toes</h2>
            <p>Pointed toes are one of the BIGGEST ways to avoid deductions in your floor routine!</p>
          </div>

          <div className="two-col">
            <div>
              <div className="card">
                <h3>Why Pointed Toes Matter So Much</h3>
                <p>
                  Judges watch your feet <strong>constantly</strong> during floor. Every single jump, 
                  leap, turn, and tumbling pass is checked for toe point. Flexed or relaxed feet can 
                  cost you <strong>0.05 to 0.10 points per element</strong> — and those add up FAST!
                </p>
                <div className="tip-box">
                  <strong>⚡ Quick Math:</strong> If you have 8 elements and forget to point your 
                  toes on just 4 of them, that's up to <strong>0.40 points lost</strong> — just from your feet!
                </div>
              </div>

              <div className="card">
                <h3>How to Get Perfect Toe Point</h3>
                <ul>
                  <li><strong>Practice barefoot at home:</strong> Sit with legs straight and practice pointing 
                  as hard as you can for 30 seconds, rest, repeat 10 times</li>
                  <li><strong>Use a resistance band:</strong> Wrap it around your foot and practice pointing 
                  against the resistance to build strength</li>
                  <li><strong>Think &quot;reach through your toes&quot;</strong> — imagine your toes are trying 
                  to touch something far away</li>
                  <li><strong>Check in the mirror:</strong> Do your turns and poses while watching your feet</li>
                  <li><strong>Ask a friend to watch:</strong> Have them call out &quot;toes!&quot; whenever 
                  they catch you forgetting</li>
                </ul>
              </div>
            </div>

            <div className="img-card">
              <img src="/images/pointed-toes.png" alt="Gymnast with perfectly pointed toes" />
              <p className="caption">Every detail matters — from fingertips to toe tips! ✨</p>
            </div>
          </div>

          <div className="pro-tip">
            <strong>🌟 Pro Tip for Parents:</strong> Encourage your gymnast to practice pointing toes 
            even while watching TV! It becomes muscle memory over time. You can also gently remind 
            them during practice runs at home.
          </div>
        </div>
      </section>

      {/* Straight Legs Section */}
      <section className="section" id="legs">
        <div className="container">
          <div className="section-header">
            <span className="emoji">🦵</span>
            <h2>Straight Legs = Big Scores</h2>
            <p>Bent knees are one of the most common deductions at Level Gold. Let's fix that!</p>
          </div>

          <div className="two-col">
            <div className="img-card">
              <img src="/images/straight-legs.png" alt="Gymnast performing a leap with straight legs" />
              <p className="caption">Straight legs make every move look effortless and beautiful 💫</p>
            </div>

            <div>
              <div className="card">
                <h3>Where Judges Look for Straight Legs</h3>
                <ul>
                  <li><strong>Leaps and jumps:</strong> Both legs should be fully extended at the peak</li>
                  <li><strong>Handstands:</strong> No bent knees at any point!</li>
                  <li><strong>Tumbling:</strong> Legs together AND straight during flight</li>
                  <li><strong>Turns:</strong> The supporting leg AND the free leg should be straight</li>
                  <li><strong>Dance elements:</strong> Every arabesque, scale, and passé matters</li>
                </ul>
              </div>

              <div className="card">
                <h3>Exercises to Build Straight-Leg Strength</h3>
                <ul>
                  <li><strong>Wall sits with straight legs forward:</strong> Sit against a wall and 
                  hold legs straight out — builds quad strength</li>
                  <li><strong>Leg lifts:</strong> Lie on your back, keep legs perfectly straight, 
                  lift to 90° and lower slowly</li>
                  <li><strong>Relevés with straight knees:</strong> Rise on your toes, squeezing 
                  your knees completely straight</li>
                  <li><strong>Straddle stretches:</strong> Flexibility helps keep legs straight in leaps</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="tip-box">
            <strong>⚡ Deduction Alert:</strong> A slightly bent knee = 0.05 deduction. A noticeably 
            bent knee = 0.10. Significantly bent = 0.30! Judges can see even tiny bends, so practice 
            locking those knees.
          </div>
        </div>
      </section>

      {/* Landings Section */}
      <section className="section" id="landings">
        <div className="container">
          <div className="section-header">
            <span className="emoji">🎯</span>
            <h2>Stick Your Landings!</h2>
            <p>No falls, no steps, no hops — just clean, confident landings every time.</p>
          </div>

          <div className="two-col">
            <div>
              <div className="card">
                <h3>🚫 No Falling — The #1 Rule</h3>
                <p>
                  A fall on floor costs a massive <strong>0.50 point deduction</strong>. That's half 
                  a point gone in one moment! At Level Gold, that can be the difference between a 
                  medal and no medal.
                </p>
                <ul>
                  <li><strong>Under-rotate slightly rather than over-rotate</strong> — it's easier to 
                  save a short landing than an over-rotation</li>
                  <li><strong>Bend your knees on landing</strong> — absorb the impact, don't fight it</li>
                  <li><strong>Keep your core tight</strong> — a strong core = a stable landing</li>
                  <li><strong>Eyes up, chest up</strong> — looking down pulls you forward</li>
                </ul>
              </div>

              <div className="card">
                <h3>🦶 No Steps on Landings</h3>
                <p>
                  Even a small step or hop on a landing is a <strong>0.10 deduction</strong>. 
                  Judges want to see you &quot;stick it&quot; — land and hold perfectly still.
                </p>
                <ul>
                  <li><strong>Land toe-ball-heel:</strong> Roll through your feet, not flat-footed</li>
                  <li><strong>Squeeze your glutes:</strong> This stabilizes your whole body</li>
                  <li><strong>Arms up and still:</strong> Don't wave your arms to balance — hold them strong</li>
                  <li><strong>Practice on a line:</strong> Land on a line on the floor to train precision</li>
                </ul>
              </div>
            </div>

            <div className="img-card">
              <img src="/images/perfect-landing.png" alt="Gymnast sticking a perfect landing" />
              <p className="caption">Stick it! 🎯 A clean landing = happy judges</p>
            </div>
          </div>

          <div className="pro-tip">
            <strong>🌟 Pro Tip:</strong> Practice &quot;stick drills&quot; — jump off a low surface and 
            practice landing perfectly still for 3 seconds. Do this 20 times a day and your landings 
            will improve SO much!
          </div>
        </div>
      </section>

      {/* Music Section */}
      <section className="section" id="music">
        <div className="container">
          <div className="section-header">
            <span className="emoji">🎵</span>
            <h2>Choosing the Perfect Floor Music</h2>
            <p>Great music makes your routine memorable and helps you perform your best!</p>
          </div>

          <div className="img-card">
            <img src="/images/music-choice.png" alt="Gymnast choosing music for floor routine" />
            <p className="caption">The right music makes your routine unforgettable! 🎶</p>
          </div>

          <div className="card">
            <h3>🎶 What Makes Great Floor Music?</h3>
            <p>At Level Gold, your music sets the mood for your ENTIRE routine. Here's what to look for:</p>
            <ul>
              <li><strong>No words/lyrics allowed!</strong> Instrumental only (this is a USA Gymnastics rule)</li>
              <li><strong>Fits your personality:</strong> Powerful and dramatic? Fun and bouncy? Elegant and graceful?</li>
              <li><strong>Has clear accents:</strong> Musical &quot;hits&quot; that match your tumbling and dance elements</li>
              <li><strong>Right length:</strong> Floor music should be 1:00 to 1:30 (Level Gold requirement)</li>
              <li><strong>Builds energy:</strong> The best routines have a story — start, middle, exciting finish!</li>
            </ul>
          </div>

          <div className="music-grid">
            <div className="music-item">
              <div className="genre">🎬 Movie Soundtracks</div>
              <div className="desc">Epic, dramatic, great for powerful routines</div>
            </div>
            <div className="music-item">
              <div className="genre">🎹 Classical Remix</div>
              <div className="desc">Elegant with a modern twist</div>
            </div>
            <div className="music-item">
              <div className="genre">💃 Latin/Flamenco</div>
              <div className="desc">Fun, energetic, crowd favorite</div>
            </div>
            <div className="music-item">
              <div className="genre">🎸 Pop Instrumental</div>
              <div className="desc">Catchy and audience-friendly</div>
            </div>
          </div>

          <div className="card">
            <h3>🎯 How to Pick YOUR Music</h3>
            <ul className="checklist">
              <li>Listen to lots of options — ask your coach for suggestions</li>
              <li>Dance freely to the music — does it make you want to MOVE?</li>
              <li>Make sure it has spots for your tumbling passes</li>
              <li>Check that you can express emotion to it (judges love artistry!)</li>
              <li>Have it professionally cut to the right length</li>
              <li>Practice with it until you can &quot;feel&quot; every beat</li>
            </ul>
          </div>

          <div className="tip-box">
            <strong>⚡ Important:</strong> You&apos;ll get a <strong>time deduction</strong> if your routine 
            is too short or too long! Have your coach time your routine to the music multiple times.
          </div>
        </div>
      </section>

      {/* Dance & Artistry */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="emoji">💃</span>
            <h2>Dance &amp; Artistry</h2>
            <p>Floor isn't just tumbling — the dance and artistic elements earn major points too!</p>
          </div>

          <div className="two-col">
            <div className="img-card">
              <img src="/images/dance-sequence.png" alt="Gymnast performing an elegant dance sequence" />
              <p className="caption">Express yourself! Dance is where your personality shines ✨</p>
            </div>

            <div>
              <div className="card">
                <h3>Making Your Dance Elements Shine</h3>
                <ul>
                  <li><strong>Use your whole body:</strong> Fingers, head, facial expressions — everything!</li>
                  <li><strong>Connect with the music:</strong> Move WITH the beats, not just near them</li>
                  <li><strong>Tell a story:</strong> Happy? Fierce? Playful? Pick a character and commit!</li>
                  <li><strong>Use the whole floor:</strong> Don't stay in one spot — fill the space</li>
                  <li><strong>Practice in front of a mirror:</strong> Watch your own performance and adjust</li>
                </ul>
              </div>

              <div className="pro-tip">
                <strong>🌟 Secret Weapon:</strong> Judges notice gymnasts who perform to the AUDIENCE, 
                not just to the floor. Make eye contact with the judges, smile, and show confidence. 
                This is called <strong>&quot;projection&quot;</strong> and it can set you apart!
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tumbling */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="emoji">🤸</span>
            <h2>Tumbling Tips</h2>
            <p>Clean tumbling is where you can really separate yourself from the competition!</p>
          </div>

          <div className="two-col">
            <div>
              <div className="card">
                <h3>Keys to Clean Tumbling</h3>
                <ul>
                  <li><strong>Tight body position:</strong> Squeeze everything — legs, core, arms</li>
                  <li><strong>Point your toes in the air:</strong> Even during flips!</li>
                  <li><strong>Straight legs during flight:</strong> Bent knees = instant deductions</li>
                  <li><strong>Controlled landings:</strong> Better to do a slightly easier skill CLEAN 
                  than a harder skill with falls</li>
                  <li><strong>Practice basics:</strong> A perfect cartwheel is better than a sloppy back tuck</li>
                </ul>
              </div>
            </div>

            <div className="img-card">
              <img src="/images/tumbling.png" alt="Gymnast performing tumbling pass" />
              <p className="caption">Clean tumbling = confident gymnast! 🤸</p>
            </div>
          </div>
        </div>
      </section>

      {/* Scoring Section */}
      <section className="section" id="scoring">
        <div className="container">
          <div className="section-header">
            <span className="emoji">🏆</span>
            <h2>How to Get the Most Points</h2>
            <p>Understanding how scoring works is the KEY to maximizing your score!</p>
          </div>

          <div className="img-card">
            <img src="/images/scoring.png" alt="Gymnastics scoreboard" />
            <p className="caption">Every tenth of a point matters! 🏆</p>
          </div>

          <div className="card">
            <h3>📊 How Floor Scoring Works at Level Gold</h3>
            <p>
              Your score is based on a <strong>start value</strong> (how difficult your routine is) 
              minus <strong>deductions</strong> (errors judges see). At Level Gold, the start value 
              is set by the level requirements, so the key is <strong>minimizing deductions</strong>!
            </p>

            <h4 style={{ marginTop: '20px', marginBottom: '12px' }}>Common Deductions to Avoid:</h4>

            <div className="score-bar">
              <span className="score-label">Fall</span>
              <div className="score-track">
                <div className="score-fill" style={{ width: '100%', background: '#EF4444' }}>-0.50</div>
              </div>
            </div>
            <div className="score-bar">
              <span className="score-label">Bent Legs (big)</span>
              <div className="score-track">
                <div className="score-fill" style={{ width: '60%', background: '#F97316' }}>-0.30</div>
              </div>
            </div>
            <div className="score-bar">
              <span className="score-label">Large Step</span>
              <div className="score-track">
                <div className="score-fill" style={{ width: '40%', background: '#F59E0B' }}>-0.20</div>
              </div>
            </div>
            <div className="score-bar">
              <span className="score-label">Small Step/Hop</span>
              <div className="score-track">
                <div className="score-fill" style={{ width: '20%', background: '#EAB308' }}>-0.10</div>
              </div>
            </div>
            <div className="score-bar">
              <span className="score-label">Flexed Feet</span>
              <div className="score-track">
                <div className="score-fill" style={{ width: '20%', background: '#84CC16' }}>-0.05-0.10</div>
              </div>
            </div>
            <div className="score-bar">
              <span className="score-label">Bent Knees (small)</span>
              <div className="score-track">
                <div className="score-fill" style={{ width: '10%', background: '#22C55E' }}>-0.05</div>
              </div>
            </div>
          </div>

          <div className="card">
            <h3>🎯 Top 10 Tips to Maximize Your Score</h3>
            <ul className="checklist">
              <li><strong>Clean basics over hard skills:</strong> A perfect routine beats a sloppy one every time</li>
              <li><strong>Point your toes on EVERYTHING:</strong> This is the easiest way to avoid deductions</li>
              <li><strong>Straight legs always:</strong> Lock those knees especially during leaps and jumps</li>
              <li><strong>Stick your landings:</strong> Practice until you can stick 9 out of 10 times</li>
              <li><strong>Use the full floor:</strong> Stay within bounds and use all four corners</li>
              <li><strong>Match your music:</strong> Artistic expression earns you bonus consideration</li>
              <li><strong>Nail your poses:</strong> Start and finish positions matter — hold them with confidence</li>
              <li><strong>Control your speed:</strong> Don't rush! Controlled movements look more polished</li>
              <li><strong>Smile and perform:</strong> Judges appreciate artistry and confidence</li>
              <li><strong>Finish STRONG:</strong> Your final pose should be your most confident moment</li>
            </ul>
          </div>

          <div className="pro-tip">
            <strong>🌟 The Golden Rule of Scoring:</strong> You can&apos;t get points ADDED for difficulty 
            at Level Gold — but you CAN lose points for every mistake. So the winning strategy is: 
            <strong>be as clean and polished as possible</strong>. Perfection beats difficulty every time!
          </div>
        </div>
      </section>

      {/* Final Motivation */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="emoji">⭐</span>
            <h2>You&apos;ve Got This!</h2>
          </div>

          <div className="card" style={{ textAlign: 'center', background: 'linear-gradient(135deg, #F5F3FF, #FDF2F8)' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '16px' }}>
              Remember: Every Champion Was Once a Beginner ✨
            </h3>
            <p style={{ fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
              Level Gold is an amazing achievement! Whether you&apos;re preparing for your first 
              competition or working toward your personal best, remember that practice, patience, 
              and a positive attitude are your best tools. 
            </p>
            <p style={{ fontSize: '1.1rem', marginTop: '16px' }}>
              <strong>Keep working hard, have fun, and let your personality shine on that floor!</strong> 💜
            </p>
          </div>
        </div>
      </section>

      {/* Exceptional Results */}
      <section className="section" id="results">
        <div className="content-wrapper">
          <div className="section-header">
            <h2>🏆 Exceptional Results</h2>
          </div>
          <div style={{ textAlign: 'center', maxWidth: '500px', margin: '0 auto' }}>
            <img 
              src="/images/exceptional-results.jpg" 
              alt="An example of exceptional results - young gymnast with trophy at Charity Challenge Cup"
              style={{ width: '100%', borderRadius: '16px', boxShadow: '0 8px 32px rgba(128, 0, 128, 0.2)' }}
            />
            <p style={{ marginTop: '16px', fontStyle: 'italic', color: '#6b21a8', fontWeight: '600', fontSize: '1.1rem' }}>
              An example of exceptional results ✨
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <p>
          Made with <span className="heart">❤️</span> for Level Gold gymnasts everywhere
        </p>
        <p style={{ marginTop: '8px', fontSize: '0.8rem' }}>
          © 2025 Level Gold Floor Routine Guide | Not affiliated with USA Gymnastics
        </p>
      </footer>
    </>
  );
}
