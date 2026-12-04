'use strict';
// Lantern book shelf: key ideas paraphrased in original wording, no text reproduced from the books.
const BOOK_SHELVES=[{id:'b-psych',name:'Psychology'},{id:'b-phil',name:'Philosophy'},{id:'b-think',name:'Thinking'},{id:'b-power',name:'Power & people'},{id:'b-money',name:'Money & trading'},{id:'b-prod',name:'Productivity'},{id:'b-big',name:'Big picture'}];
function B(id,shelf,title,author,hook,ideas,q,a){return {id:'b-'+id,shelf,title,author,hook,ideas,q,a};}
const BOOKS=[
// Psychology and the mind. Key ideas written in original words; no text from the books.
B("thinking-fast-slow","b-psych","Thinking, Fast and Slow","Daniel Kahneman","Your mind runs two systems, and the lazy one usually wins.",[
["The mind has a fast mode (automatic, intuitive, effortless) and a slow mode (deliberate, effortful, logical). Most of the day runs on the fast one.","Assume your first answer is the fast one, and check it when stakes are high."],
["The slow system is lazy. It tends to accept whatever the fast system offers unless something forces it to engage.","Build forced pauses into important decisions, like a checklist or a waiting period."],
["Anchoring: an arbitrary number seen first pulls later estimates toward it, even when you know it is irrelevant.","Before negotiating or estimating, set your own number first."],
["Availability: we judge how likely something is by how easily examples come to mind, so vivid or recent events feel more common than they are.","When something feels common, ask whether it is common or just memorable."],
["Prospect theory: people judge outcomes as gains or losses from a reference point, and losses weigh roughly twice as much as equal gains.","Notice which reference point you are using; changing it changes the decision."],
["The experiencing self and the remembering self disagree. Memory overweights the peak and the ending and largely ignores duration.","Design experiences, and habits, to end well."]],
"What does the slow system tend to do with the fast system's suggestions?","It usually accepts them without checking, because it is lazy, unless something forces it to engage."),

B("influence","b-psych","Influence","Robert Cialdini","Most yeses come from shortcuts, not arguments.",[
["People rely on mental shortcuts to decide quickly. Persuaders trigger those shortcuts so the yes happens automatically.","When you agree fast, ask which shortcut just fired."],
["Reciprocity: receiving something, even unasked, creates a strong pull to give back.","A free gift is often the opening of a trade. Accept it without owing a yes."],
["Commitment and consistency: once we take a small public stand, we act to stay consistent with it, even into bigger requests.","Judge the big request on its own, not on the small yes you already gave."],
["Social proof: when unsure, we copy what similar people are doing.","Ask whether the crowd actually knows more than you, or is just as unsure."],
["Liking and authority: we say yes more to people we like and to symbols of expertise such as titles and uniforms.","Separate the messenger from the offer before deciding."],
["Scarcity: things seem more valuable when they are rare or about to disappear.","When a deadline creates urgency, ask whether you would want it with no deadline."]],
"What is the commitment-and-consistency principle?","After a small stand or yes, people act to stay consistent with it, which makes bigger requests easier to accept."),

B("mans-search-meaning","b-psych","Man's Search for Meaning","Viktor Frankl","Meaning is what lets people survive what should break them.",[
["Frankl, a psychiatrist, survived Nazi camps and noticed that prisoners who held onto a purpose endured better than those who lost one.","Name one reason for your effort that is bigger than comfort."],
["Even when everything external is taken, a person keeps the freedom to choose their attitude toward it.","In a situation you cannot change, pick the stance you will take."],
["Logotherapy, his approach, holds that the main human drive is not pleasure or power but meaning.","When you feel empty, look for meaning before looking for pleasure."],
["Meaning can come from work or creation, from love and connection, and from how one faces unavoidable suffering.","Check all three sources when one is missing."],
["Suffering is not meaningful in itself, but it can become meaningful through the response to it.","Ask what a hard period could make you capable of."],
["Happiness cannot be pursued directly; it follows as a side effect of devotion to something or someone.","Aim at a purpose and let happiness arrive on the way."]],
"According to Frankl, what freedom remains when everything else is taken?","The freedom to choose one's attitude toward the situation."),

B("body-keeps-score","b-psych","The Body Keeps the Score","Bessel van der Kolk","Trauma is stored not only in memory but in the body.",[
["Overwhelming experiences can leave the nervous system stuck on alarm long after the danger has passed.","Treat persistent jumpiness or numbness as a body signal, not a character flaw."],
["Under extreme stress, parts of the brain that handle language and timeline go quiet, so memories may be stored as fragments and sensations.","Not being able to explain a reaction does not make it imaginary."],
["Talking alone often is not enough; regulation of the body is part of recovery.","Include body-based calm, like breath, movement or rhythm, alongside reflection."],
["Safety and connection with other people are central to healing, because the nervous system calms through relationship.","Notice which people your body relaxes around."],
["The book discusses approaches such as EMDR, yoga, neurofeedback and theatre as ways of reconnecting body and mind.","If something serious is unresolved, work with a qualified professional rather than alone."],
["Reclaiming a sense of agency, feeling that your actions matter, is a key part of recovery.","Small acts of choice rebuild the feeling of control."]],
"Why does the book argue talking alone is often not enough?","Because trauma lives in the body's alarm system, so recovery also needs bodily regulation and safe connection."),

B("predictably-irrational","b-psych","Predictably Irrational","Dan Ariely","Our mistakes are not random. They repeat in patterns you can predict.",[
["Irrational decisions are systematic, which means they can be anticipated and designed around.","Look for your repeated mistakes, not one-off ones."],
["Relativity: we judge value by comparison, so a decoy option can make another choice look better.","When three options are offered, ask which one exists only to steer you."],
["Free has outsized power; a zero price makes people pick worse deals.","Compare the value, not whether one option is free."],
["Social norms and market norms clash. Paying for something that was a favour can kill goodwill.","Keep money out of relationships that run on goodwill."],
["Arousal and emotion change decisions far more than people predict when they are calm.","Make rules for hot moments while you are cold."],
["Ownership makes us overvalue what we have, and expectations shape how things actually taste and feel.","Ask what you would pay for it if you did not own it."]],
"What is the decoy effect?","Adding a clearly inferior option makes a similar, better option look more attractive by comparison."),

B("mindset","b-psych","Mindset","Carol Dweck","Believing ability can grow changes how you face failure.",[
["A fixed mindset sees ability as set; a growth mindset sees it as developable through effort and strategy.","Notice whether you treat a skill as a verdict or a work in progress."],
["In a fixed mindset, failure is a judgment on who you are, so challenges feel threatening.","Reframe failure as information about strategy, not identity."],
["In a growth mindset, effort is the path to mastery, not a sign of low talent.","Stop hiding effort; it is the method."],
["Praising intelligence can make people avoid challenges; praising process encourages persistence.","Praise yourself and others for strategy and effort, not talent."],
["Mindset is not all-or-nothing. People hold different mindsets in different areas and can slide under stress.","Find the area where you are most fixed."],
["A growth mindset is not just positive thinking; effort without new strategies or help does not work.","When stuck, change the method, not only the effort."]],
"Why can praising intelligence backfire?","It ties worth to fixed talent, so people avoid challenges that might show they are not smart."),

B("grit","b-psych","Grit","Angela Duckworth","Long-term passion plus persistence beats raw talent.",[
["Grit is sustained passion and perseverance toward long-term goals, and it predicts achievement beyond talent.","Pick one long goal and measure yourself by staying power."],
["Effort counts twice: talent times effort gives skill, and skill times effort gives achievement.","Treat consistent effort as the multiplier."],
["Passion usually develops over time through interest, practice, purpose and hope, rather than arriving fully formed.","Do not wait to feel passionate; start and let interest deepen."],
["Deliberate practice means stretch goals, full focus, immediate feedback and repetition with reflection.","Practise the hard parts, not the comfortable ones."],
["Purpose, the sense that your work helps others, sustains effort when interest dips.","Link your goal to someone it helps."],
["Grit can be grown from the outside in, through cultures and environments that expect persistence.","Spend time around people who finish things."]],
"What are the four sources of passion in Grit's view?","Interest, practice, purpose and hope."),

B("emotional-intelligence","b-psych","Emotional Intelligence","Daniel Goleman","How you handle emotions can matter as much as IQ.",[
["Emotional intelligence includes knowing your emotions, managing them, motivating yourself, reading others and handling relationships.","Rate yourself on each and pick the weakest to work on."],
["Strong emotions can hijack thinking: an alarm system reacts before the reasoning brain has caught up.","When flooded, delay action until the surge passes."],
["Self-awareness, naming the feeling while it happens, is the foundation for everything else.","Put a precise word on what you feel today."],
["Impulse control, the ability to delay gratification, predicts later success.","Practise waiting on small wants."],
["Empathy is reading feelings from tone, face and body, often more than from words.","Listen to how something is said, not just what."],
["These skills can be learned, unlike much of IQ.","Treat emotional skills as trainable, like any other."]],
"What is an emotional hijack?","A fast emotional alarm response that takes over before the reasoning part of the brain can respond."),

B("power-of-habit","b-psych","The Power of Habit","Charles Duhigg","Habits run on a loop you can redesign.",[
["A habit is a loop: a cue triggers a routine that delivers a reward.","Write down the cue for the habit you want to change."],
["The brain automates repeated loops so it can save effort, which is why habits run without thought.","Expect old habits to fire on autopilot; plan for it."],
["Craving drives the loop: the brain begins anticipating the reward at the cue.","Find the real reward you crave, it may not be the obvious one."],
["To change a habit, keep the cue and the reward but swap the routine.","Replace the routine, don't just fight it."],
["Keystone habits, like exercise or planning, trigger changes in other areas.","Pick one keystone habit and protect it."],
["Belief, often supported by a group, helps changes stick under stress.","Join or create a group that makes the new habit normal."]],
"What is the golden rule of habit change?","Keep the same cue and reward but change the routine in between."),

B("atomic-habits","b-psych","Atomic Habits","James Clear","Tiny changes compound into large results.",[
["Small improvements repeated daily add up dramatically over time, while results lag behind effort.","Judge habits by direction, not by early results."],
["Focus on systems rather than goals; goals set direction, systems create progress.","Write the daily system behind your current goal."],
["The deepest change is identity-based: each action is a vote for the person you want to be.","Ask what someone with your target identity would do now."],
["Four levers: make the habit obvious, attractive, easy and satisfying, and reverse them to break bad habits.","Make your bad habit invisible and harder."],
["Environment shapes behaviour more than motivation does.","Rearrange one space to make the good habit the default."],
["Reduce friction: scale habits down to a version taking a couple of minutes, then grow them.","Start with a version too small to skip."]],
"Why does Atomic Habits favour systems over goals?","Goals only set direction; the daily system is what produces progress, and winners and losers often share goals."),

B("quiet","b-psych","Quiet","Susan Cain","Introversion is a strength the loud world undervalues.",[
["Many cultures prize extroversion, treating boldness and talkativeness as the ideal.","Notice where you are performing extroversion to fit in."],
["Introverts tend to prefer lower stimulation and recharge alone, not because they dislike people.","Plan recovery time after social demands."],
["Group brainstorming and open offices can suppress good ideas; solitude helps deep work and creativity.","Think alone first, then share."],
["Introverts can act out of character for things they care about, then need to restore themselves.","Use free-trait moments for what matters, and protect recovery."],
["Temperament is partly inborn, but people can stretch within a range.","Work with your temperament, not against it."],
["Mixed teams and relationships work best when each style's needs are respected.","Ask quieter people for input in writing."]],
"What does Quiet say about group brainstorming?","It can suppress good ideas; people often think better alone first and then share."),

B("attached","b-psych","Attached","Amir Levine & Rachel Heller","How you bond is a pattern, and patterns can be recognised.",[
["Adults show attachment styles: secure, anxious and avoidant, which shape how they behave in relationships.","Identify which style shows up when you feel distance."],
["Anxious attachment is sensitive to signs of distance and seeks closeness and reassurance.","Treat strong anxiety about distance as a signal to communicate, not to test."],
["Avoidant attachment values independence and uses distancing when intimacy rises.","Notice distancing moves like focusing on flaws or ex-partners."],
["Anxious and avoidant partners often trap each other in a cycle of chasing and withdrawing.","Spot the cycle rather than blaming either person."],
["Needing a partner is not weakness; dependency is part of human nature.","Stop shaming your need for closeness."],
["Effective communication states needs directly, early and calmly.","Say what you need plainly rather than hinting."]],
"What cycle forms between anxious and avoidant partners?","One pursues closeness, the other withdraws, which increases pursuit and withdrawal in a loop."),

B("courage-disliked","b-psych","The Courage to Be Disliked","Ichiro Kishimi & Fumitake Koga","Freedom begins when you stop living for approval.",[
["Written as a dialogue based on Adlerian psychology, it argues the past does not determine you; we use past events to serve present goals.","Ask what purpose an old excuse is serving now."],
["All problems are interpersonal problems, rooted in comparison and relationships.","Look for the relationship behind your current stress."],
["Separation of tasks: work out whose task something is, and do not take on others' tasks or let them take yours.","Ask whose consequence this is, then act only on yours."],
["Seeking recognition makes you live someone else's life.","Choose one decision this week without seeking approval."],
["Freedom involves being willing to be disliked by some people.","Accept that some disapproval is the cost of living by your values."],
["Contribution to others, not praise, gives a stable sense of worth.","Measure your day by what you contributed."]],
"What is 'separation of tasks'?","Identifying whose task something is, based on who bears the consequences, and not intruding on others' tasks or letting them intrude on yours."),

B("lost-connections","b-psych","Lost Connections","Johann Hari","Depression and anxiety often signal unmet needs, not only brain chemistry.",[
["Hari questions the idea that depression is only a chemical imbalance and explores social and environmental causes.","Look at your life conditions, not only your mood."],
["He describes disconnections: from meaningful work, other people, meaningful values, status and respect, nature, and a hopeful future.","Check which connection is most missing for you."],
["Junk values, chasing money, status and appearance, are linked to lower wellbeing.","Notice how much of your effort goes to external rewards."],
["Reconnection, such as community, meaningful work and shared purpose, can be part of recovery.","Add one point of real connection this week."],
["Childhood trauma and loss of control at work are among factors linked to distress.","Increase control over one part of your work."],
["He does not reject medication, but argues for addressing life conditions too; professional help still matters.","Use both inner and outer changes, with professional guidance where needed."]],
"What are 'junk values' in Lost Connections?","Externally focused values like money, status and appearance, linked to lower wellbeing."),

B("flow","b-psych","Flow","Mihaly Csikszentmihalyi","The best moments are usually effortful, not relaxing.",[
["Flow is a state of total absorption where time distorts and self-consciousness fades.","Recall your last flow moment and what made it possible."],
["Flow appears when challenge roughly matches skill: too easy is boring, too hard is anxiety.","Adjust difficulty up or down to find the edge."],
["It needs clear goals and immediate feedback.","Give tasks a clear finish line and a way to see progress."],
["Ordering attention is central; chaos in consciousness feels like distress.","Protect focus from interruptions."],
["Work and ordinary activities can produce flow if structured well.","Turn a routine task into a skill challenge."],
["A life with frequent flow feels more meaningful and enjoyable.","Plan your day to include at least one flow block."]],
"When does flow tend to occur?","When challenge roughly matches skill, with clear goals and immediate feedback."),

B("stumbling-happiness","b-psych","Stumbling on Happiness","Daniel Gilbert","We are bad at predicting what will make us happy.",[
["Humans can imagine futures, but our predictions about how we will feel are systematically off.","Treat your forecasts of future feelings with doubt."],
["Imagination fills gaps with details and leaves out others, so imagined futures feel more vivid and simpler than reality.","List what your imagined future leaves out."],
["We project present feelings onto the future, assuming tomorrow will feel like today.","Do not decide big things when hungry, angry or euphoric."],
["A psychological immune system helps us adapt to bad events faster than expected.","Remember you have recovered from bad events before."],
["We adapt to irreversible choices more easily than reversible ones.","Commit when you can; endless options reduce satisfaction."],
["The best guide to future happiness is often the actual experience of people already in that situation.","Ask people living your option how it feels."]],
"What does Gilbert suggest is the best predictor of how you'll feel in a situation?","The reported experience of people already in that situation."),

B("happiness-hypothesis","b-psych","The Happiness Hypothesis","Jonathan Haidt","Old wisdom, tested against modern psychology.",[
["The mind is divided: an emotional elephant and a reasoning rider; the rider has limited control.","Train the elephant with habits rather than relying on willpower."],
["Reciprocity and fairness are deep social instincts.","Use reciprocity deliberately to build trust."],
["We see others' faults more easily than our own.","Look for the flaw you accuse others of in yourself."],
["Happiness comes partly from conditions like relationships, meaningful work and control, not only from inner change.","Improve one external condition alongside inner work."],
["Adversity can lead to growth when it forces new meaning.","Ask what a past difficulty taught you."],
["Happiness comes from between: right relationships with people, work and something larger.","Strengthen one relationship this week."]],
"What is the elephant and rider metaphor?","The mind's emotional, automatic side is an elephant and reasoning is a rider with limited control over it."),

B("righteous-mind","b-psych","The Righteous Mind","Jonathan Haidt","Intuition comes first; reasoning comes second to justify it.",[
["Moral judgments are mostly fast intuitions; reasoning usually follows to defend them.","When certain on a moral issue, look for the gut reaction first."],
["To change minds, speak to the intuition, the elephant, not just the reasoning.","Build goodwill before presenting arguments."],
["People draw on several moral foundations, such as care, fairness, liberty, loyalty, authority and sanctity.","Identify which foundations your opponent prioritises."],
["Different political groups weigh these foundations differently, which explains much disagreement.","Translate your argument into their foundations."],
["Humans are mostly selfish but also groupish; we bind into teams.","Notice when team loyalty is making your judgment for you."],
["Shared morality binds groups together but also blinds them to the other side.","Read a thoughtful case from the side you oppose."]],
"In Haidt's view, what comes first: moral intuition or reasoning?","Intuition comes first; reasoning usually follows to justify it."),

B("behave","b-psych","Behave","Robert Sapolsky","To explain any action, look at every timescale before it.",[
["Behaviour is explained across layers: the second before (neurons), minutes and hours before (hormones), years (development), and millennia (evolution and culture).","Ask about multiple timescales before judging an action."],
["The frontal cortex supports self-control and doing the harder right thing, and matures late.","Expect weaker self-control when tired or stressed."],
["Hormones like testosterone and oxytocin amplify tendencies already present rather than simply causing behaviour.","Context matters more than a single chemical."],
["Childhood environment, including stress and adversity, shapes adult behaviour.","Be curious about where a reaction was learned."],
["Us-versus-them thinking forms quickly and can be shifted by changing who counts as us.","Look for categories that unite rather than divide."],
["Biology complicates simple notions of blame and free will.","Judge behaviour with more context and less contempt."]],
"How does Sapolsky explain a single behaviour?","By looking across timescales, from neurons seconds before to development, culture and evolution."),

B("why-we-sleep","b-psych","Why We Sleep","Matthew Walker","Sleep is not lost time. It is maintenance.",[
["Sleep supports memory, learning, emotional regulation and physical health.","Treat sleep as part of your work, not a break from it."],
["Different stages do different jobs: deep sleep helps consolidate memories; REM is linked to emotional processing and creativity.","Protect a full night, not just its start."],
["Short sleep impairs attention and judgment, often without the person noticing.","Avoid important decisions after a bad night."],
["Circadian rhythm and sleep pressure set when you feel sleepy; caffeine masks sleep pressure.","Cut caffeine well before bedtime."],
["Regular schedules, darkness, cool rooms and limiting screens and alcohol help sleep.","Set a consistent wake time, including weekends."],
["Some of the book's specific statistics have been debated by researchers, but the core message, that sleep matters, is widely accepted.","Focus on consistency more than chasing exact numbers."]],
"What does caffeine do to sleep pressure?","It masks it by blocking the signal of sleepiness, without removing the need for sleep."),
// Philosophy and meaning.
B("meditations","b-phil","Meditations","Marcus Aurelius","A Roman emperor's private notes on staying decent under pressure.",[
["Written as personal reminders, not for publication; Marcus coaches himself on how to act well amid power, war and plague.","Keep a short private journal of reminders to yourself."],
["Expect difficult people each day; they act from ignorance of good and bad, and you share a common nature with them.","Prepare in the morning for friction so it does not surprise you."],
["Distress comes from your judgment about an event, not the event itself; change the judgment and the distress eases.","Rewrite one upsetting thought as a neutral description."],
["Life is short and everything passes, including fame; this makes present action more important, not less.","Do today's duty as if it were your last chance to do it well."],
["Obstacles can become material: what stands in the way can be turned into a chance to practise virtue.","Ask which virtue the current obstacle lets you practise."],
["Return attention to the present moment and to what is in your control: your intentions and actions.","When overwhelmed, shrink focus to the next right action."]],
"Where does Marcus locate the source of distress?","In our judgment about events, not the events themselves."),

B("letters-stoic","b-phil","Letters from a Stoic","Seneca","Practical letters on time, wealth, friendship and fear.",[
["Time is the one possession truly ours, yet we let others take it freely.","Track where your time went yesterday and reclaim one hour."],
["Rehearse poverty or hardship occasionally so it stops frightening you.","Spend a day living very simply on purpose."],
["We suffer more in imagination than in reality; most fears never happen.","Write your worst fear and estimate how likely it is."],
["Read deeply from a few good authors instead of skimming many.","Pick one book and reread it rather than starting another."],
["Choose friends carefully, and be the kind of friend you want; character spreads through company.","Spend more time with one person who improves you."],
["Philosophy is for practice, not display; it should change how you live.","Turn one idea you agree with into a behaviour this week."]],
"What does Seneca say about imagined fears?","We suffer more in imagination than in reality; most feared things never happen."),

B("daily-stoic","b-phil","The Daily Stoic","Ryan Holiday & Stephen Hanselman","A page a day of Stoic practice.",[
["Built as a year of daily readings, each pairing a Stoic passage with a reflection.","Small daily doses of reflection compound like habits."],
["The readings follow three Stoic disciplines: perception, action and will.","Each day, check one of the three in your behaviour."],
["Perception: see events clearly without adding drama or judgment.","Describe a problem in plain, neutral words."],
["Action: act for the common good, with justice and effort, regardless of applause.","Do one useful thing nobody will see."],
["Will: accept what you cannot change and choose your response.","Release one outcome you cannot control today."],
["The value is in repetition; Stoicism works as a practice, not a belief.","Review your day each night with three questions: what did I do well, badly, and leave undone?"]],
"What are the three Stoic disciplines the book is structured around?","Perception, action and will."),

B("ego-enemy","b-phil","Ego Is the Enemy","Ryan Holiday","Your biggest obstacle is often your own self-importance.",[
["Ego is an unhealthy belief in our own importance, and it sabotages us at every stage: aspiring, succeeding and failing.","Ask which stage you are in and how ego shows up there."],
["When aspiring, ego swaps real work for talk and image.","Talk less about your plans and do more of them."],
["Stay a student; ego stops learning by making you think you know enough.","Find someone ahead of you and learn from them."],
["When succeeding, ego breeds entitlement, paranoia and the need to control everything.","Remember the luck and help behind your wins."],
["When failing, ego blames others and refuses to learn.","After a setback, list what you control and change it."],
["Measure yourself by your own standards and the work itself, not recognition.","Define success in terms of effort and craft, not applause."]],
"What three stages does Holiday say ego sabotages?","Aspiring, succeeding and failing."),

B("obstacle-way","b-phil","The Obstacle Is the Way","Ryan Holiday","The block in the road can become the road.",[
["Drawing on Stoicism, it argues obstacles can be turned into opportunities by how we respond.","Ask what a problem forces you to learn or build."],
["Perception: see the obstacle objectively, without panic or exaggeration.","Strip the emotion from the facts before acting."],
["Action: act with persistence and creativity, attacking the problem in small steps.","Take one small action on the hardest problem today."],
["Iteration: failure is feedback; keep trying different angles.","Change the approach after each failure, not the goal."],
["Will: accept what cannot be changed and use it to build inner strength.","Prepare for things going wrong as part of the plan."],
["Helping others and staying in the present help carry you through.","When stuck, help someone else with their problem."]],
"What are the three disciplines Holiday uses to turn obstacles around?","Perception, action and will."),

B("myth-sisyphus","b-phil","The Myth of Sisyphus","Albert Camus","Life has no given meaning. Live fully anyway.",[
["The absurd is the clash between our hunger for meaning and a universe that offers none.","Notice when you demand a meaning life has not provided."],
["Camus asks whether, facing the absurd, life is worth living, and answers yes.","Treat life as worth living without needing a final answer."],
["He rejects escaping the absurd through false hope or leaps of faith that deny the problem.","Avoid comforting stories that require ignoring facts."],
["The response is revolt: keep living with full awareness, refusing to give in.","Hold the question open and keep acting."],
["Freedom and passion follow: without a fixed meaning, you can live intensely and freely.","Fill today with experiences you choose deliberately."],
["Sisyphus, pushing his rock forever, can be imagined happy because he owns his struggle.","Find ownership in your repetitive work."]],
"What is the 'absurd' in Camus' sense?","The conflict between humans' search for meaning and the universe's silence."),

B("beyond-good-evil","b-phil","Beyond Good and Evil","Friedrich Nietzsche","Question the values you were handed.",[
["Nietzsche argues that philosophers' 'truths' often disguise personal prejudices and drives.","Ask what a belief you hold does for you."],
["Morality has a history; values that seem eternal were created by people for reasons.","Trace one of your values back to where you got it."],
["He contrasts master morality (valuing strength, nobility) with slave morality (valuing humility, born from resentment).","Notice when you call a weakness a virtue to feel better."],
["The will to power, a drive to grow and assert, underlies much of life.","See ambition as natural rather than shameful."],
["Free spirits question inherited dogmas and create their own values.","Rewrite one rule you follow in your own terms."],
["Perspectivism: there are many perspectives, and no view from nowhere.","Look at a problem from three different angles."]],
"What does Nietzsche suggest about philosophers' truths?","They often disguise the philosophers' own prejudices and drives."),

B("art-of-war","b-phil","The Art of War","Sun Tzu","Win before the battle begins.",[
["The best victory is won without fighting, by strategy, positioning and alliances.","Look for a way to win the conflict without direct confrontation."],
["Know yourself and your opponent; ignorance of either brings risk.","Write your strengths and weaknesses next to your competition's."],
["All warfare relies on deception: appear weak when strong and strong when weak.","Do not reveal your full plan before acting."],
["Plan carefully before acting; calculations made in advance decide outcomes.","Spend more time on planning than reacting."],
["Attack where the opponent is unprepared and avoid strength.","Compete where others are weak, not where they are strong."],
["Adapt like water to terrain; rigid plans fail.","Prepare options, not one fixed path."]],
"What does Sun Tzu consider the best kind of victory?","One won without fighting."),

B("tao-te-ching","b-phil","Tao Te Ching","Laozi","Strength through softness, action through not forcing.",[
["The Tao, the underlying way of things, cannot be fully named or grasped by words.","Hold your explanations of life loosely."],
["Wu wei: act without forcing, moving with the grain of situations.","Notice where you are pushing too hard and ease off."],
["Softness overcomes hardness, like water wearing down stone.","Use patience instead of force in a current conflict."],
["Leaders lead best when people barely notice them.","Remove obstacles for others rather than controlling them."],
["Simplicity and fewer desires bring contentment.","Want less of something for a week."],
["Opposites depend on each other; high and low, hard and easy define each other.","Look for the hidden benefit in a current difficulty."]],
"What is wu wei?","Acting without forcing, in harmony with the natural flow of things."),

B("sophies-world","b-phil","Sophie's World","Jostein Gaarder","A novel that walks through the history of philosophy.",[
["A teenager receives mysterious letters that begin with questions like who are you and where does the world come from.","Ask yourself one big question this week and write an answer."],
["The novel tours Western philosophy from the pre-Socratics through Socrates, Plato and Aristotle to modern thinkers.","Use it as a map of philosophy's main ideas."],
["Philosophy starts with wonder, which children have and adults often lose.","Look at something ordinary as if seeing it for the first time."],
["Each era's thinkers responded to the questions of those before them.","Trace how one idea changed over time."],
["The story itself turns on questions of reality and who is writing whom.","Question assumptions about your own story."],
["It is a gateway: an overview meant to spark further reading, not a full study.","Pick one philosopher from it to read more deeply."]],
"According to Sophie's World, where does philosophy begin?","With wonder about the world and our existence."),

B("consolations-philosophy","b-phil","The Consolations of Philosophy","Alain de Botton","Six philosophers as therapists for everyday pain.",[
["De Botton uses six thinkers to address common sufferings.","Match a current problem to one of the six consolations."],
["Socrates for unpopularity: popular opinion is not the same as truth.","Check if criticism is reasoned or just common."],
["Epicurus for lack of money: happiness needs friends, freedom and thought more than wealth.","List what you need versus what you assume you need."],
["Seneca for frustration: expect setbacks so they hurt less.","Lower expectations about things you cannot control."],
["Montaigne for inadequacy: we are all fallible and bodily, so be kinder about flaws.","Laugh at one of your own flaws."],
["Schopenhauer for a broken heart, Nietzsche for difficulties: pain is common and can be productive.","Ask what a hard period could grow in you."]],
"What did Epicurus think happiness required?","Friends, freedom and thoughtful reflection more than wealth."),

B("four-thousand-weeks","b-phil","Four Thousand Weeks","Oliver Burkeman","You have about 4,000 weeks. You will never get everything done.",[
["An average lifespan is roughly four thousand weeks, which makes time management a question of finitude.","Accept that you will leave most things undone."],
["Productivity tricks often create more work; efficiency makes more demands arrive.","Stop trying to clear the inbox; choose what to ignore."],
["Choose what to neglect deliberately, rather than letting neglect happen by accident.","Pick three things you will intentionally not do."],
["Limit work in progress: fewer active projects means more get finished.","Cap your active projects at three."],
["Patience and embracing slowness help in a culture that wants everything now.","Let one task take its natural time."],
["Meaning comes from engaging fully in limited time, not escaping limits.","Give full attention to one ordinary activity today."]],
"Why does Burkeman say efficiency doesn't solve being busy?","Becoming more efficient tends to bring more demands, so the workload grows."),

B("subtle-art","b-phil","The Subtle Art of Not Giving a F*ck","Mark Manson","Care about fewer things, and choose them well.",[
["You only have so much to care about; pick what is worth caring about.","List what you care about and cross out what is not worth it."],
["Wanting a positive experience is a negative experience; accepting negatives is positive.","Accept some discomfort as the price of what you want."],
["Choose your struggle: what pain are you willing to tolerate for your goals?","Name the pain that comes with the goal you want."],
["Responsibility is not the same as fault; you are responsible for your response even if not to blame.","Take ownership of one response today."],
["Certainty is the enemy of growth; hold beliefs loosely.","Ask how you might be wrong about something important."],
["Rejection and saying no are essential to commitment.","Say no to one thing so you can commit to something else."]],
"What is the difference between responsibility and fault in the book?","Fault is about what happened in the past; responsibility is about how you choose to respond now."),

B("power-of-now","b-phil","The Power of Now","Eckhart Tolle","The present is the only place life happens.",[
["Much suffering comes from identifying with the mind's constant stream of thoughts.","Watch your thoughts for a minute without engaging them."],
["Most stress lives in mental time: regret about the past and worry about the future.","Return attention to what you are doing right now."],
["The pain-body is accumulated emotional pain that can flare up and take over.","Notice old emotional patterns when they flare."],
["Acceptance of the present moment, not resignation, lets action come from clarity.","Accept what is, then act."],
["Observing the mind creates space between you and your reactions.","Name a reaction as it happens."],
["Ordinary activities can become practices of presence.","Do one routine task with full attention."]],
"What is the 'pain-body' in Tolle's book?","Accumulated emotional pain that can flare up and take over thinking and behaviour."),

B("four-agreements","b-phil","The Four Agreements","Don Miguel Ruiz","Four simple rules to stop creating needless suffering.",[
["We live by agreements absorbed from culture, many of which cause suffering.","Question one rule you live by."],
["Be impeccable with your word: speak truthfully and avoid using words against yourself or others.","Drop one negative phrase you use about yourself."],
["Don't take anything personally: others' actions reflect their own world.","When hurt, ask what that action says about them."],
["Don't make assumptions: ask questions and communicate clearly.","Replace one assumption with a direct question."],
["Always do your best, which varies by circumstance; that is enough.","Judge yourself by effort given the day you had."],
["Changing agreements takes practice and repetition.","Practise one agreement for a full week."]],
"What are the four agreements?","Be impeccable with your word, don't take anything personally, don't make assumptions, always do your best."),
// Critical thinking and decisions.
B("black-swan","b-think","The Black Swan","Nassim Nicholas Taleb","The rare event you didn't model is the one that changes everything.",[
["A black swan is rare, has huge impact, and is explained after the fact as if it were predictable.","Ask which rare events would hurt you most, not which are likely."],
["Some domains are mild (heights, weights), others wild (wealth, markets), where one event can dominate the total.","Know which kind of domain you operate in."],
["We create neat stories to explain the past, which makes us overconfident about predicting the future.","Distrust explanations that only appeared after the event."],
["Silent evidence: we see survivors and miss the failures that disappeared.","Look for the missing failures in success stories."],
["Experts in wild domains forecast poorly, yet their confidence remains.","Prefer robustness over forecasts."],
["Position yourself to limit damage from negative surprises and gain from positive ones.","Cap your downside, keep some exposure to upside."]],
"What are the three features of a black swan?","It is rare, has extreme impact, and is rationalised after the fact as predictable."),

B("antifragile","b-think","Antifragile","Nassim Nicholas Taleb","Some things grow stronger from shocks.",[
["Fragile things break under stress, robust things resist it, and antifragile things improve from it.","Classify your income, health and skills as fragile, robust or antifragile."],
["Muscles and immune systems benefit from small stressors; removing all stress weakens them.","Add small, survivable challenges to your routine."],
["Over-intervention and over-protection can make systems fragile.","Resist fixing things that are working through small fluctuations."],
["Barbell strategy: combine very safe positions with small, high-upside bets, avoiding the middle.","Keep most resources safe and a small part in bold experiments."],
["Optionality, having choices without obligations, lets you benefit from uncertainty.","Create options that cost little and could pay a lot."],
["Skin in the game: decision makers should bear the consequences of their choices.","Trust advice more from people who share the downside."]],
"What is a barbell strategy?","Combining extremely safe positions with small high-risk, high-upside bets, while avoiding the middle."),

B("fooled-randomness","b-think","Fooled by Randomness","Nassim Nicholas Taleb","Luck often wears the mask of skill.",[
["People mistake luck for skill, especially in markets where randomness is large.","Ask how much of a winning record could be luck."],
["Survivorship: with enough traders, some will succeed by chance alone.","Judge strategies by process and sample size, not by stars."],
["Consider alternative histories: what else could have happened with the same decision.","Grade decisions on all outcomes that were possible."],
["Small samples and short periods give misleading signals.","Wait for enough data before concluding."],
["Blowups often come from strategies that win small and often but risk a rare huge loss.","Avoid strategies with hidden catastrophic downside."],
["Emotion overreacts to noise when you check results too often.","Check performance less frequently to reduce noise-driven decisions."]],
"Why does checking results too often mislead?","Short-term results are mostly noise, so frequent checking triggers emotional reactions to randomness."),

B("thinking-bets","b-think","Thinking in Bets","Annie Duke","Life is poker, not chess. Judge decisions, not results.",[
["Resulting is judging a decision by its outcome, which confuses luck with quality.","Grade decisions separately from how they turned out."],
["Decisions are bets on uncertain futures with incomplete information.","State your confidence as a percentage."],
["Saying 'I'm not sure' and estimating probabilities improves accuracy.","Replace yes or no beliefs with likelihoods."],
["Seek truth-seeking groups that reward accuracy over agreement.","Find one person who will challenge your reasoning."],
["Mental time travel: imagine the future self reviewing the decision.","Ask how you will view this choice in a year."],
["Pre-commitment devices protect future decisions from emotion.","Set rules before the session begins."]],
"What is 'resulting'?","Judging the quality of a decision by its outcome rather than by the decision process."),

B("superforecasting","b-think","Superforecasting","Philip Tetlock & Dan Gardner","Some people predict better. Here's what they do.",[
["In forecasting tournaments, a small group of ordinary people consistently outperformed others, including experts.","Accuracy can be trained, not just inherited."],
["Superforecasters break questions into smaller, answerable parts.","Split a big question into pieces you can estimate."],
["They start with base rates (outside view) then adjust with specifics (inside view).","Ask how often this usually happens before considering details."],
["They update beliefs often in small increments as new information arrives.","Revise your view in small steps when evidence appears."],
["They are actively open-minded and treat beliefs as hypotheses to test.","Write what would change your mind."],
["Keeping score with precise forecasts makes improvement possible.","Track your predictions and how they turned out."]],
"What is the outside view?","Starting with base rates for similar cases before adjusting for specifics."),

B("factfulness","b-think","Factfulness","Hans Rosling","The world is better than you think, and our instincts mislead us.",[
["Many people answer basic questions about the world worse than chance, usually too pessimistically.","Check a global belief against current data."],
["The gap instinct divides the world into two groups when most people are in the middle.","Look for the majority between extremes."],
["The negativity instinct: bad news is more noticed, while slow improvements go unreported.","Ask what has improved in the area you worry about."],
["The straight-line instinct assumes trends continue in a straight line.","Consider whether a trend might curve or level off."],
["The size instinct misjudges numbers without comparison.","Compare a number to something before reacting."],
["The urgency instinct pushes rushed decisions; most problems are not as immediate as presented.","Take a breath before reacting to urgent claims."]],
"What does the gap instinct do?","It divides the world into two opposite groups and ignores the majority in the middle."),

B("scout-mindset","b-think","The Scout Mindset","Julia Galef","Want to see what's true, not to win.",[
["The soldier mindset defends beliefs; the scout mindset tries to see things as they are.","Notice when you are defending rather than exploring."],
["Motivated reasoning protects comfort, self-image and social belonging.","Ask what you would lose if a belief were false."],
["Tests: would you judge this evidence the same way if it supported the other side?","Apply the same standard to both sides."],
["Scouts hold beliefs with calibrated confidence.","Attach a confidence level to your strongest beliefs."],
["Changing your mind is updating, not losing.","Say I was wrong about one thing this week."],
["Identity can trap thinking; hold your identities lightly.","Avoid making a view part of who you are."]],
"How does the scout mindset differ from the soldier mindset?","The soldier defends beliefs; the scout wants to see what is actually true."),

B("noise","b-think","Noise","Daniel Kahneman, Olivier Sibony & Cass Sunstein","Two experts, same case, different answers.",[
["Bias is systematic error; noise is random scatter in judgments that should be identical.","Measure how consistent your own judgments are."],
["Noise is common in courts, insurance, medicine and hiring, and costly.","Assume judgments vary more than people think."],
["Occasion noise: the same person judges differently depending on mood, time or weather.","Make important judgments at consistent times and conditions."],
["Decision hygiene reduces noise: structure, independence and aggregating judgments.","Gather independent views before discussing."],
["Guidelines and simple rules often beat unstructured expert judgment.","Use a checklist for repeated decisions."],
["Break a judgment into parts and score them separately before combining.","Score criteria one by one before overall judgment."]],
"What is the difference between bias and noise?","Bias is consistent error in one direction; noise is random variability in judgments that should be the same."),

B("great-mental-models","b-think","The Great Mental Models","Shane Parrish","Borrow thinking tools from many fields.",[
["Mental models are simplified representations of how things work; a broad toolkit improves decisions.","Learn one model from a field outside your own."],
["The map is not the territory: models simplify and can mislead.","Ask what your model leaves out."],
["Circle of competence: know where your knowledge ends.","Write the edges of what you really understand."],
["First principles: break problems to fundamentals and rebuild.","Question an assumption in your work from scratch."],
["Second-order thinking and probabilistic thinking improve forecasts of consequences.","Ask and then what, and how likely."],
["Inversion: solve a problem by thinking about how to fail.","List ways to ruin your goal, then avoid them."]],
"What is inversion?","Thinking about a problem backwards, e.g. how to fail, and avoiding those paths."),

B("poor-charlies-almanack","b-think","Poor Charlie's Almanack","Charlie Munger","A latticework of models and a habit of avoiding stupidity.",[
["Munger, Buffett's partner, advocates a latticework of mental models from many disciplines.","Combine models from psychology, maths and economics."],
["Avoiding stupidity can be more valuable than seeking brilliance.","List your common errors and avoid them."],
["Human misjudgment arises from many tendencies like incentives, envy and denial.","Check which psychological tendency is shaping a decision."],
["Incentives are powerful; show me the incentive to predict behaviour.","Ask what someone is rewarded for."],
["Patience and concentrated bets on high-quality opportunities can win.","Wait for strong opportunities rather than acting constantly."],
["Lifelong learning compounds like interest.","Read daily in areas that build your latticework."]],
"Why does Munger stress incentives?","Incentives strongly shape behaviour, often more than people admit."),

B("freakonomics","b-think","Freakonomics","Steven Levitt & Stephen Dubner","Incentives and data explain surprising things.",[
["Incentives, economic, social and moral, drive behaviour in unexpected areas.","Look for the incentive behind puzzling behaviour."],
["Conventional wisdom is often wrong; data can reveal hidden patterns.","Test a common belief with evidence."],
["Experts sometimes use information advantages for their own benefit.","Ask what the expert gains from your choice."],
["Correlation is not causation; look for hidden variables.","Look for a third factor before concluding cause."],
["Cheating appears wherever incentives reward it, even among professionals.","Design systems that make cheating unrewarding."],
["Asking unusual questions can lead to useful answers.","Ask a strange question about your work."]],
"What lesson does Freakonomics draw about conventional wisdom?","It is often wrong; data can reveal hidden patterns and causes."),

B("signal-noise","b-think","The Signal and the Noise","Nate Silver","Why most predictions fail and some don't.",[
["Predictions often fail because people mistake noise for signal.","Separate true patterns from random variation."],
["Bayesian thinking: start with a prior belief and update with evidence.","Update your belief step by step as evidence comes in."],
["Overfitting: complex models can fit past data well but predict poorly.","Prefer simpler models that generalise."],
["Weather forecasting improved with feedback; some fields lack such feedback.","Seek fast feedback loops in your decisions."],
["Foxes, who use many approaches and adapt, forecast better than hedgehogs with one big idea.","Combine perspectives rather than relying on one."],
["State uncertainty honestly with probabilities.","Give a range rather than a single number."]],
"What is overfitting?","When a model matches past data too closely, including noise, and predicts the future poorly."),

B("lie-statistics","b-think","How to Lie with Statistics","Darrell Huff","Numbers can mislead without being false.",[
["Biased samples produce misleading conclusions.","Ask who was measured and who was left out."],
["Average can mean mean, median or mode, and the choice changes the story.","Ask which average is being used."],
["Graphs can exaggerate with truncated axes or stretched scales.","Check where the axis starts."],
["Precise-looking figures can hide large uncertainty.","Ask about the margin of error."],
["Correlation is presented as causation.","Look for other explanations."],
["Five questions: who says so, how do they know, what's missing, did someone change the subject, does it make sense.","Apply these questions to a statistic you see today."]],
"How can a graph mislead without false data?","By truncating or stretching axes to exaggerate changes."),

B("algorithms-live-by","b-think","Algorithms to Live By","Brian Christian & Tom Griffiths","Computer science solutions for everyday decisions.",[
["Optimal stopping: in some searches, explore a set portion of options, then pick the next best one (about 37%).","Set an exploration period before committing."],
["Explore versus exploit: try new things early, use known favourites later.","Explore more when you have time ahead."],
["Sorting and caching ideas apply to organising your space: keep recent items close.","Keep frequently used items within reach."],
["Scheduling: choose rules based on what you optimise, like finishing shortest tasks first.","Pick a scheduling rule that matches your goal."],
["Overfitting warns against over-planning with too many factors.","Use fewer criteria when uncertain."],
["Some problems are hard; good-enough solutions are rational.","Accept good enough for complex decisions."]],
"What is the explore-exploit trade-off?","Balancing trying new options with using known good ones, exploring more when more time remains."),

B("range","b-think","Range","David Epstein","Generalists often triumph in a specialised world.",[
["Early specialisation works in kind environments with clear rules, like golf or chess.","Know whether your field is kind or wicked."],
["In wicked environments with unclear patterns, broad experience helps.","Learn from adjacent fields."],
["Sampling different activities helps find the best fit.","Try something outside your usual lane."],
["Analogical thinking draws on many domains to solve new problems.","Look for an analogy from another field."],
["Late starters can outperform because of match quality.","Do not treat switching late as failure."],
["Learning that feels hard, like spacing and testing, works better than easy practice.","Choose harder, slower learning methods."]],
"What is a 'wicked' learning environment?","One where rules are unclear, feedback is delayed or misleading, and patterns are not stable."),
// Power, persuasion and people.
B("48-laws-power","b-power","The 48 Laws of Power","Robert Greene","A field guide to how power actually moves.",[
["Greene distils historical examples into rules of power, presented amorally as how power operates, not how it should.","Read it to recognise tactics, not to copy them blindly."],
["Never make a superior feel outshone; insecure people punish those who threaten their image.","Be careful how you display your strengths to people above you."],
["Guard your reputation and say less than necessary; the more you speak, the more you expose.","In tense meetings, speak less and listen more."],
["Make others depend on you and control the options they see.","Notice when someone controls the choices you are shown."],
["Unpredictability, absence and scarcity increase perceived value.","Recognise when someone uses withdrawal to raise their value."],
["The book's tactics include deception; understanding them is a defence against manipulation.","Spot one law being used on you this week."]],
"How does Greene present the laws of power?","Amorally, as descriptions of how power operates historically, not as moral advice."),

B("laws-human-nature","b-power","The Laws of Human Nature","Robert Greene","Understand the forces behind people, including you.",[
["Irrationality: emotions shape our reasoning, so we must notice how feelings bend thinking.","Pause and name the emotion behind a decision."],
["Narcissism ranges from healthy to deep; empathy is the antidote to self-absorption.","Practise genuine curiosity about others' views."],
["Role-playing: people wear masks; read nonverbal cues to see what lies beneath.","Watch for gaps between words and body language."],
["Character is revealed through patterns of behaviour over time, not single acts.","Judge people by repeated actions, not promises."],
["Envy and grandiosity often hide behind friendliness or confidence.","Notice subtle envy in compliments with a sting."],
["Mortality: awareness of death can give urgency and purpose.","Use your limited time to focus on what matters."]],
"How does Greene suggest judging someone's character?","By patterns of behaviour over time rather than single actions or words."),

B("art-seduction","b-power","The Art of Seduction","Robert Greene","Seduction as a study of attention and desire.",[
["Greene describes seducer types and tactics drawn from historical figures, framing seduction as psychological influence.","Learn the patterns to recognise manipulation."],
["Seducers target people who feel something is missing, offering to fill that gap.","Notice when someone seems to know exactly what you lack."],
["Mixed signals and creating ambiguity are used to hold attention.","Treat deliberate hot-cold behaviour as a warning sign."],
["Isolation from others increases influence.","Be wary of anyone who pulls you away from your support network."],
["Idealisation and fantasy are used to make people feel special.","Separate the feeling of being special from the facts."],
["Understanding these tactics helps defend against them, especially in manipulative relationships.","Keep trusted friends in the loop during intense new relationships."]],
"Why is isolation a warning sign in seduction tactics?","Separating someone from their support network increases the influencer's control."),

B("mastery","b-power","Mastery","Robert Greene","Mastery follows a path: find your calling, apprentice, then create.",[
["Discover your life's task by looking back to childhood inclinations and deep interests.","List what fascinated you before others told you what to like."],
["The ideal apprenticeship focuses on learning, not money or status.","Choose roles that teach most, not pay most, early on."],
["Find mentors and absorb their knowledge, then move beyond them.","Learn from a mentor with an eye to independence."],
["Social intelligence helps you navigate politics without losing focus.","Read people realistically, without naivety."],
["The creative-active phase comes after deep knowledge.","Build fundamentals before seeking originality."],
["Mastery is intuitive understanding built from thousands of hours.","Commit to a long practice horizon."]],
"What does Greene say an apprenticeship should prioritise?","Learning, over money or status."),

B("how-win-friends","b-power","How to Win Friends and Influence People","Dale Carnegie","People respond to warmth, interest and respect.",[
["Criticism makes people defensive; it rarely changes behaviour.","Replace one criticism with a request."],
["Give honest appreciation; people crave feeling important.","Thank someone specifically today."],
["Become genuinely interested in others; ask about them.","Ask a question and listen fully."],
["Remember and use people's names.","Learn and use one new name this week."],
["Avoid arguments; you cannot truly win them.","Agree with something before disagreeing."],
["Let others save face and feel the idea is theirs.","Ask questions that let them reach the conclusion."]],
"Why does Carnegie advise against criticism?","It makes people defensive and rarely changes behaviour."),

B("never-split-difference","b-power","Never Split the Difference","Chris Voss","Negotiation lessons from an FBI hostage negotiator.",[
["Negotiation is emotional, not purely rational; tactical empathy builds trust.","Name the other side's emotion before arguing."],
["Mirroring, repeating the last few words, invites people to elaborate.","Repeat a key phrase as a question to learn more."],
["Labeling emotions, like it seems you are worried, reduces tension.","Label the feeling you sense in a tense talk."],
["Calibrated questions starting with how or what make others solve your problem.","Ask how am I supposed to do that when pressed."],
["No can be more useful than yes; it gives people a sense of control.","Ask questions where no means progress."],
["Prepare and look for unknown factors that change the deal.","Before a negotiation, list what you do not know."]],
"What are calibrated questions?","Open questions starting with how or what that make the other side think about your problem."),

B("crucial-conversations","b-power","Crucial Conversations","Kerry Patterson et al.","How to talk when stakes are high and emotions run strong.",[
["Crucial conversations involve high stakes, strong emotions and differing opinions.","Spot them early rather than avoiding them."],
["Start with heart: know what you really want for yourself, others and the relationship.","Ask what you want before speaking."],
["Watch for silence or violence as signs that safety has broken down.","Notice withdrawal or attack in yourself and others."],
["Make it safe with mutual purpose and mutual respect.","State a shared goal before raising a problem."],
["Separate facts from your story about them.","Describe what happened before saying what you think it means."],
["End with clear decisions, owners and follow-up.","Write who does what by when."]],
"What two signs suggest safety has broken down in a conversation?","Silence (withdrawing) or violence (attacking)."),

B("pre-suasion","b-power","Pre-Suasion","Robert Cialdini","What happens before the request decides the answer.",[
["The moment before a message shapes how it is received by directing attention.","Set context before making a request."],
["Whatever is in focus seems more important.","Notice what someone draws your attention to before asking."],
["Associations matter: words and images prime related thoughts.","Use language that primes the mindset you want."],
["Unity, shared identity, increases influence.","Highlight what you genuinely share with others."],
["Ethics matter: pre-suasion can be used manipulatively.","Use these tools honestly and recognise misuse."],
["Openers like asking if someone is helpful can prime helpful behaviour.","Notice priming questions used on you."]],
"What is pre-suasion?","Shaping attention and context before a message so people are more receptive to it."),

B("gift-of-fear","b-power","The Gift of Fear","Gavin de Becker","Intuition often detects danger before logic can explain it.",[
["Fear is a signal; intuition often picks up warning signs before conscious reasoning.","Respect a sudden sense of unease."],
["People often override intuition to be polite.","Do not let politeness overrule your safety."],
["Common warning signs include a stranger acting as if you are already a team, excess charm or detail, unasked-for favours and promises, and refusing to accept no.","Notice when someone ignores your no."],
["Persistent fear is different from true fear; worry can drain resources.","Separate intuitive alarms from general anxiety."],
["Violence is often predictable with context.","Pay attention to patterns, not just single incidents."],
["Setting boundaries clearly and early is protective.","Say no clearly once and do not negotiate it."]],
"Why does de Becker warn against politeness overriding intuition?","Because people dismiss warning signs to avoid seeming rude, which can increase danger."),

B("games-people-play","b-power","Games People Play","Eric Berne","Repeating social scripts with hidden payoffs.",[
["Berne's transactional analysis describes three ego states: Parent, Adult and Child.","Notice which state you are speaking from."],
["Transactions can be complementary or crossed, causing conflict when crossed.","Spot when a conversation is crossed between states."],
["Games are repeated interactions with a hidden motive and a predictable payoff.","Ask what payoff a repeating conflict gives."],
["Example games include Why Don't You, Yes But, where help is offered and rejected to prove nothing works.","Notice when advice is asked for only to be rejected."],
["Games give strokes, attention and recognition, even if negative.","Offer positive recognition to reduce game playing."],
["Stepping out of a game means refusing the expected move.","Respond from Adult when invited into a game."]],
"What is the Yes, But game?","Someone asks for help, rejects each suggestion with yes, but, and the payoff is proving no one can help."),
// Money and trading.
B("psychology-money","b-money","The Psychology of Money","Morgan Housel","Doing well with money is more about behaviour than intelligence.",[
["Financial outcomes depend heavily on behaviour, which is hard to teach and easy to get wrong.","Focus on habits more than clever strategies."],
["Everyone's money decisions make sense to them, shaped by their own experiences and era.","Ask what experiences shaped your money beliefs."],
["Luck and risk are siblings; outcomes are not purely deserved.","Be humble about wins and gentle about losses."],
["Compounding works best when uninterrupted; staying in the game matters more than peak returns.","Avoid decisions that could force you out."],
["Wealth is what you don't spend; it's hidden, unlike visible spending.","Measure progress by savings, not purchases."],
["Leave room for error; plans must survive being wrong.","Add a margin of safety to every financial plan."]],
"Why does Housel say staying in the game matters?","Compounding needs uninterrupted time, so avoiding ruin is more important than maximising returns."),

B("rich-dad-poor-dad","b-money","Rich Dad Poor Dad","Robert Kiyosaki","Two fathers, two money mindsets.",[
["Kiyosaki contrasts his educated but struggling father with a friend's entrepreneurial father.","Notice which money mindset you were raised with."],
["Assets put money in your pocket; liabilities take it out.","Classify what you own by cash flow."],
["The rich focus on acquiring assets; others buy liabilities thinking they are assets.","Before buying, ask whether it produces income."],
["Financial literacy, understanding accounting, investing and markets, is essential.","Learn one financial concept this week."],
["Work to learn, not just to earn, early in life.","Choose roles that build skills like sales and management."],
["The book has been criticised for vague advice and some claims; take the mindset lessons and verify specifics.","Use it for mindset, and check details elsewhere."]],
"How does Kiyosaki define an asset?","Something that puts money in your pocket."),

B("intelligent-investor","b-money","The Intelligent Investor","Benjamin Graham","Price is what you pay; value is what you get.",[
["Investing is different from speculation; investment requires analysis, safety of principal and adequate return.","Know whether you are investing or speculating."],
["Mr. Market offers prices daily based on mood; you can ignore him or take advantage.","Treat price swings as offers, not instructions."],
["Margin of safety: buy with a cushion between price and value.","Never pay full price for estimated value."],
["Defensive investors seek simplicity and safety; enterprising ones do more work.","Choose your investor type honestly."],
["Diversification and discipline protect against mistakes.","Spread risk and follow rules."],
["Emotion is the investor's chief problem.","Write rules that limit emotional decisions."]],
"What is Graham's 'Mr. Market'?","A metaphor for the market's mood-driven daily price offers, which you can ignore or use."),

B("trading-in-the-zone","b-money","Trading in the Zone","Mark Douglas","Consistent trading is a mindset, not a prediction.",[
["Most trading failures come from beliefs and emotions, not lack of analysis.","Audit your mindset as seriously as your charts."],
["Any single trade outcome is uncertain; edges play out over many trades.","Think in series of trades, not individual ones."],
["Accept risk fully before entering, so losses do not trigger emotional reactions.","Know and accept your loss before you click."],
["Fear of being wrong, missing out or losing money leads to errors.","Name which fear is active before a trade."],
["Thinking in probabilities means executing your edge without needing to know the outcome.","Take every valid setup, not just the ones that feel right."],
["Consistency comes from rules and self-trust built through following them.","Follow your rules for a set number of trades without changes."]],
"Why does Douglas say thinking in probabilities matters?","Because single outcomes are random; an edge only shows over many trades, so you execute without needing to know each result."),

B("market-wizards","b-money","Market Wizards","Jack Schwager","Interviews with top traders show many paths, shared principles.",[
["Successful traders use very different methods, from fundamental to technical.","Find a method that fits your personality."],
["Risk management and cutting losses are common to nearly all.","Make loss control non-negotiable."],
["Discipline matters more than having a perfect system.","Follow your system consistently."],
["Many top traders lost heavily early before learning.","Treat early losses as tuition, but keep them small."],
["Confidence comes from preparation and a tested edge.","Build confidence by testing your system."],
["Emotional control and independence of thought are vital.","Avoid trading on others' tips."]],
"What principle is common to almost all Market Wizards?","Strict risk management and cutting losses."),

B("reminiscences-stock-operator","b-money","Reminiscences of a Stock Operator","Edwin Lefèvre","The fictionalised life of a legendary speculator.",[
["The book follows Larry Livingston, a thinly veiled Jesse Livermore, through booms and busts.","Study a trader's mistakes, not only his wins."],
["Big money comes from sitting through major moves, not constant trading.","Let winning trades run when the trend holds."],
["Markets repeat because human nature repeats.","Look for familiar emotional patterns in price."],
["Hope and fear cause traders to hold losers and cut winners.","Reverse that habit: cut losers, hold winners."],
["Tips and others' opinions led him into losses.","Trade your own plan."],
["Even great traders blow up when they break their own rules.","Follow rules most closely after success."]],
"What does the book say causes traders to hold losers and cut winners?","Hope keeps them in losers and fear makes them exit winners early."),

B("almanack-naval","b-money","The Almanack of Naval Ravikant","Eric Jorgenson","Wealth and happiness as learnable skills.",[
["Seek wealth, assets that earn while you sleep, rather than just money or status.","Build something that earns without your hours."],
["Leverage comes from labour, capital and especially code and media.","Use content or code to scale your work."],
["Specific knowledge is what you know that cannot easily be taught, often found through curiosity.","Notice what you do that feels like play to you."],
["Play long-term games with long-term people.","Invest in relationships and reputations that compound."],
["Happiness is a skill and a choice, often about reducing desires.","Drop one desire that brings anxiety."],
["Reading and clear thinking compound.","Read foundational books repeatedly."]],
"What forms of leverage does Naval describe?","Labour, capital, and especially code and media."),

B("i-will-teach-rich","b-money","I Will Teach You to Be Rich","Ramit Sethi","Automate the basics, spend on what you love.",[
["Focus on big wins, not small savings like coffee.","Spend time on salary, rent and investing, not tiny cuts."],
["Automate savings, investments and bills.","Set one automatic transfer on payday."],
["Conscious spending: spend lavishly on what you love, cut ruthlessly on what you don't.","Write your top two spending joys and cut elsewhere."],
["Start investing early in simple, low-cost funds.","Learn what a low-cost index fund is."],
["Build credit and avoid high-interest debt.","Pay off the highest-interest debt first."],
["Negotiate salary and fees; small wins compound.","Ask for a better rate on one bill."]],
"What is conscious spending?","Spending generously on what you love and cutting costs ruthlessly elsewhere."),

B("millionaire-next-door","b-money","The Millionaire Next Door","Thomas Stanley & William Danko","Most wealthy people look ordinary.",[
["Many millionaires live below their means and avoid flashy spending.","Spend less than you earn consistently."],
["High income does not equal wealth; spending often rises with income.","Track net worth, not income."],
["Wealth builders budget, plan and invest consistently.","Write a simple monthly budget."],
["Economic outpatient care, parents funding adult children, can reduce independence.","Build your own financial independence."],
["Choosing the right career and spouse matters for wealth.","Discuss money habits early in relationships."],
["Status spending is a common barrier to wealth.","Delay status purchases."]],
"What is a key habit of the millionaires studied?","Living below their means and avoiding status spending."),

B("random-walk","b-money","A Random Walk Down Wall Street","Burton Malkiel","Most people can't beat the market. Index funds win.",[
["Stock price movements are largely unpredictable in the short term.","Be sceptical of short-term predictions."],
["Most active managers fail to beat the market after fees over time.","Compare any strategy to a simple index after costs."],
["Bubbles recur when crowds chase rising prices.","Notice when excitement replaces analysis."],
["Low-cost index investing captures market returns.","Learn how low-cost broad index funds work."],
["Diversify and match risk to your life stage.","Set allocation based on time horizon."],
["Behavioural biases hurt investors' returns.","Automate investing to reduce emotional mistakes."]],
"Why does Malkiel favour index funds?","Most active managers fail to beat the market after fees, while index funds capture market returns cheaply."),

B("principles-dalio","b-money","Principles","Ray Dalio","Write down your rules and refine them from mistakes.",[
["Principles are rules for handling recurring situations.","Write a principle after each repeated mistake."],
["Pain plus reflection equals progress.","Reflect deliberately after something hurts."],
["Radical truth and transparency improve decisions in teams.","Ask for honest feedback on one decision."],
["Five-step process: goals, problems, diagnosis, design and doing.","Use these steps on one problem this week."],
["Believability weighting: give more weight to people with track records.","Weigh advice by the adviser's record."],
["Think of situations as machines; design better systems.","Map a process and redesign one step."]],
"What does Dalio mean by pain plus reflection equals progress?","Painful experiences lead to growth when you reflect on them and learn."),

B("richest-man-babylon","b-money","The Richest Man in Babylon","George S. Clason","Ancient parables for simple money rules.",[
["Through parables set in Babylon, the book teaches basic financial habits.","Turn one parable into a habit."],
["Pay yourself first by saving a portion of earnings.","Save a fixed share of income before spending."],
["Control expenses so they don't automatically rise to match income.","Separate needs from wants."],
["Make your savings work by investing them wisely.","Learn before investing."],
["Guard your wealth from loss by seeking advice from experienced people.","Avoid investments you do not understand."],
["Increase your ability to earn through learning and skill.","Invest in a skill that raises income."]],
"What is the first rule in the book?","Pay yourself first by saving a portion of everything you earn."),

B("die-with-zero","b-money","Die With Zero","Bill Perkins","Optimise life experiences, not your final bank balance.",[
["Money is a tool to buy experiences; dying with large unused savings means wasted life.","Plan experiences as well as savings."],
["Experiences produce a memory dividend that keeps paying.","Schedule one meaningful experience soon."],
["Some experiences have time windows tied to age and health.","List experiences that expire with age."],
["Give money to children and charity while alive when it helps most.","Consider timing when giving."],
["Balance saving for the future with enjoying the present.","Set a deliberate spending plan, not just saving."],
["The approach assumes careful planning for basic security.","Secure essentials before spending down."]],
"What is a memory dividend?","The ongoing value you get from remembering experiences over time."),

B("think-grow-rich","b-money","Think and Grow Rich","Napoleon Hill","A classic on desire, belief and persistence.",[
["Success starts with a definite purpose and burning desire.","Write a precise goal with a date."],
["Faith and autosuggestion: repeat goals to shape belief.","Read your goal aloud daily."],
["Specialised knowledge and planning turn desire into action.","Make a plan and learn what it requires."],
["Persistence beats setbacks.","Keep going after the next rejection."],
["The mastermind: a group of people working toward a shared goal.","Find a small group pursuing similar goals."],
["Many claims are anecdotal and not evidence-based; use it for motivation.","Take the mindset, verify the claims."]],
"What is a mastermind group?","A group of people who share knowledge and effort toward a common goal."),

B("same-as-ever","b-money","Same as Ever","Morgan Housel","Focus on what never changes.",[
["Human behaviour, like fear, greed and the desire for status, stays constant.","Plan around constants, not predictions."],
["Risk is what you don't see coming.","Build buffers for unknown risks."],
["Expectations matter as much as outcomes for happiness.","Manage expectations as carefully as results."],
["Stories often beat statistics in persuasion.","Use stories when explaining ideas."],
["Calm plants seeds of crazy; stability encourages risky behaviour.","Be careful when things feel safest."],
["Long-term progress happens slowly; setbacks happen fast.","Stay patient through short-term disruptions."]],
"What does Housel mean by calm plants the seeds of crazy?","Stability encourages complacency and risk-taking, which leads to instability."),
// Productivity and self-mastery.
B("deep-work","b-prod","Deep Work","Cal Newport","Focused, undistracted work is rare and valuable.",[
["Deep work is focused effort without distraction that pushes your abilities; shallow work is easy, interruptible tasks.","Label your tasks as deep or shallow."],
["The ability to concentrate is becoming rarer as it becomes more valuable.","Treat focus as a competitive advantage."],
["Choose a deep-work rhythm: monastic, bimodal, rhythmic or journalistic.","Pick a schedule that fits your life."],
["Embrace boredom; constant switching weakens focus.","Wait without your phone for a few minutes each day."],
["Quit or limit tools that don't clearly serve your goals.","Remove one app that doesn't earn its place."],
["Schedule every minute and plan shallow work deliberately.","Block your day in advance."]],
"What is deep work?","Focused, distraction-free effort that pushes your abilities and creates high value."),

B("digital-minimalism","b-prod","Digital Minimalism","Cal Newport","Use technology on purpose, not by default.",[
["Digital minimalism means focusing online time on a few activities that support your values.","List the tech uses that serve your values."],
["Attention-economy apps are designed to be compulsive.","Assume apps are built to keep you hooked."],
["A digital declutter: step back from optional tech for a period, then reintroduce deliberately.","Try a short declutter of one app."],
["Solitude, time alone with your thoughts, is essential.","Take a walk without headphones."],
["Low-quality online interactions displace real conversations.","Call someone instead of liking a post."],
["Replace passive scrolling with high-quality leisure.","Plan a hobby to fill empty time."]],
"What is a digital declutter?","A period of stepping away from optional technologies, then reintroducing only those that clearly add value."),

B("essentialism","b-prod","Essentialism","Greg McKeown","Less but better.",[
["Essentialism is the disciplined pursuit of less, choosing what matters most.","Name the one priority this week."],
["If you don't prioritise your life, someone else will.","Decide before others decide for you."],
["Say no gracefully to non-essentials.","Use one polite no today."],
["Create space to explore and think before deciding.","Schedule thinking time."],
["Edit and eliminate commitments that drain without benefit.","Cancel one low-value commitment."],
["Build routines to make essential work effortless.","Make the important task the default."]],
"What is the core idea of essentialism?","The disciplined pursuit of less, focusing on what truly matters."),

B("7-habits","b-prod","The 7 Habits of Highly Effective People","Stephen Covey","Character first, technique second.",[
["Be proactive: take responsibility for your responses.","Replace I have to with I choose to."],
["Begin with the end in mind: define your values and goals.","Write a personal mission statement."],
["Put first things first: prioritise important, not just urgent, tasks.","Plan one important non-urgent task this week."],
["Think win-win and seek first to understand, then be understood.","Listen fully before replying."],
["Synergise: collaboration creates better outcomes than individual efforts.","Combine ideas with someone else."],
["Sharpen the saw: renew body, mind, heart and spirit.","Schedule renewal time."]],
"What does 'put first things first' mean?","Prioritise important tasks over merely urgent ones."),

B("getting-things-done","b-prod","Getting Things Done","David Allen","Get it out of your head and into a trusted system.",[
["Your mind is for having ideas, not holding them; capture everything.","Write down every open loop."],
["Clarify each item: is it actionable and what is the next action?","Turn tasks into specific next actions."],
["Organise into lists by context and project.","Make a projects list and a next actions list."],
["Reflect with a weekly review.","Do a weekly review on a fixed day."],
["Engage by choosing actions based on context, time and energy.","Pick tasks that match your current energy."],
["Two-minute rule: if it takes less than two minutes, do it now.","Clear quick tasks immediately."]],
"What is the two-minute rule?","If a task takes less than two minutes, do it right away."),

B("war-of-art","b-prod","The War of Art","Steven Pressfield","Resistance is the force that stops you from doing your work.",[
["Resistance is the inner force that opposes creative and meaningful work.","Name the resistance you feel today."],
["Resistance grows stronger the more important the work.","Use resistance as a sign the work matters."],
["Procrastination and distraction are forms of resistance.","Notice when busyness hides avoidance."],
["Turning pro means showing up daily regardless of mood.","Work on schedule, not on inspiration."],
["Professionals accept that the work is hard and keep going.","Expect difficulty and continue."],
["Inspiration tends to arrive after you start.","Start before you feel ready."]],
"What is 'Resistance' in Pressfield's book?","The inner force that opposes meaningful work, showing up as procrastination, fear and distraction."),

B("cant-hurt-me","b-prod","Can't Hurt Me","David Goggins","Callus the mind through voluntary hardship.",[
["Goggins recounts overcoming a difficult childhood and obstacles through extreme discipline.","Use your own story as fuel, not an excuse."],
["When you think you are done, you have more capacity than you believe.","Push slightly beyond your first quit point."],
["Accountability mirror: face hard truths about yourself.","Write honest goals and shortcomings on a note."],
["Cookie jar: recall past victories to fuel present effort.","List past wins to draw on in hard moments."],
["Voluntary hardship builds mental toughness.","Do one uncomfortable thing daily."],
["His methods are extreme; adapt them sensibly.","Use the principle without injuring yourself."]],
"What is the 'cookie jar' in Can't Hurt Me?","A mental store of past victories to recall for strength in hard moments."),

B("make-your-bed","b-prod","Make Your Bed","William H. McRaven","Small disciplines lead to bigger ones.",[
["Lessons from Navy SEAL training applied to everyday life.","Find small wins to start the day."],
["Completing a small task first builds momentum.","Do one simple task first each morning."],
["You can't succeed alone; find people to help.","Ask for help on one challenge."],
["Measure people by their heart, not appearance.","Judge people by their effort."],
["Failures and setbacks are part of the journey.","Get back up after the next setback."],
["Face fear and keep going in the darkest moments.","Act despite fear in one small way."]],
"Why does McRaven say to make your bed?","Completing a small task first creates momentum and a sense of order."),

B("4-hour-workweek","b-prod","The 4-Hour Workweek","Tim Ferriss","Design your life, not just your career.",[
["Define your ideal lifestyle and costs before chasing more income.","Price your ideal life."],
["Elimination: apply the 80/20 principle to focus on high-value tasks.","Identify the 20% of work driving most results."],
["Automation: outsource or systemise routine tasks.","Automate one repetitive task."],
["Liberation: negotiate remote work and flexible schedules.","Test working from a different place."],
["Mini-retirements spread through life, not just at the end.","Plan a short break you'd normally postpone."],
["Some tactics are dated; focus on the principles.","Use the mindset, adapt the tactics."]],
"What is the 80/20 principle as used in the book?","A small share of activities produces most results, so focus there."),

B("show-your-work","b-prod","Show Your Work","Austin Kleon","Share your process to be found.",[
["You don't have to be a genius; share what you're learning as you go.","Share one thing you learned today."],
["Document the process, not just the result.","Post a behind-the-scenes look at your work."],
["Share small things every day.","Make one small post daily."],
["Teach what you know; generosity builds an audience.","Explain a concept simply."],
["Tell good stories about your work.","Frame your work as a story."],
["Stick around and keep going; persistence matters.","Keep sharing through quiet periods."]],
"What does Kleon suggest sharing?","Your process and what you are learning, not just finished results."),

B("indistractable","b-prod","Indistractable","Nir Eyal","Distraction starts inside, not on your screen.",[
["Distraction is an escape from internal discomfort.","Notice the feeling before you reach for distraction."],
["Master internal triggers by naming and exploring the discomfort.","Write down the urge before acting on it."],
["Make time for traction by scheduling your day in time blocks.","Plan time for what matters."],
["Hack back external triggers like notifications.","Turn off non-essential notifications."],
["Prevent distraction with pacts: effort, price or identity pacts.","Make a pact that makes distraction harder."],
["Being indistractable is a skill you can build.","Practise one rule for focus this week."]],
"What does Eyal say is the root cause of distraction?","Internal discomfort that we try to escape."),

B("make-time","b-prod","Make Time","Jake Knapp & John Zeratsky","Choose a daily highlight and protect it.",[
["Choose a highlight each day, one priority to focus on.","Pick today's highlight."],
["Laser: beat distraction by making tools harder to access.","Log out of distracting apps."],
["Energise: move, eat real food, sleep and connect to fuel focus.","Take a walk before deep work."],
["Reflect: experiment with tactics and keep what works.","Track one tactic for a week."],
["Defaults like infinite feeds and busy calendars steal time.","Change one default setting."],
["Small changes in routine create more time.","Adjust one small routine."]],
"What is a daily highlight?","One chosen priority you protect time for each day."),

B("ultralearning","b-prod","Ultralearning","Scott Young","Aggressive, self-directed learning.",[
["Ultralearning is intense, self-directed learning of hard skills.","Choose one skill for focused learning."],
["Metalearning: map how to learn before starting.","Research how others learned the skill."],
["Directness: learn by doing the actual task.","Practise in real conditions."],
["Drill weak points and retrieve knowledge actively.","Test yourself instead of rereading."],
["Feedback and retention are key; space repetitions.","Review at increasing intervals."],
["Experiment with methods and build intuition.","Try a new method and evaluate it."]],
"What is directness in ultralearning?","Learning by doing the skill in the real context where it will be used."),

B("peak","b-prod","Peak","Anders Ericsson & Robert Pool","Expertise is built through deliberate practice.",[
["Deliberate practice is focused, structured practice beyond your comfort zone with feedback.","Practise at the edge of your ability."],
["Mental representations, detailed mental models, distinguish experts.","Build mental models of your skill."],
["Naive practice, repeating without improvement, plateaus quickly.","Change practice when progress stalls."],
["Coaches and feedback accelerate improvement.","Get feedback from someone skilled."],
["Talent is less important than practice quality.","Focus on practice, not innate ability."],
["Purposeful practice requires specific goals.","Set a specific improvement target."]],
"What makes deliberate practice different from naive practice?","It is focused, structured, beyond comfort, with clear goals and feedback."),

B("make-it-stick","b-prod","Make It Stick","Peter Brown, Henry Roediger & Mark McDaniel","Learning that feels hard sticks better.",[
["Rereading and highlighting create an illusion of mastery.","Stop rereading; test yourself."],
["Retrieval practice strengthens memory.","Close the book and recall."],
["Spacing practice over time improves retention.","Review after a delay."],
["Interleaving mixes topics to improve discrimination.","Mix problem types in practice."],
["Desirable difficulties make learning more durable.","Choose effortful study methods."],
["Generation, trying to answer before learning, helps.","Attempt an answer before checking."]],
"Why is retrieval practice effective?","Recalling information strengthens memory more than rereading."),
// Big-picture thinking.
B("sapiens","b-big","Sapiens","Yuval Noah Harari","Shared stories let humans cooperate at scale.",[
["The cognitive revolution let Homo sapiens develop language capable of describing fictions.","Notice the shared stories you rely on daily."],
["Shared myths such as money, nations and laws let large groups cooperate.","Recognise which institutions are shared beliefs."],
["The agricultural revolution increased food but often worsened individual lives.","Question whether progress always improves wellbeing."],
["Money, empires and religion unified humankind.","Look at how money builds trust between strangers."],
["The scientific revolution began with admitting ignorance.","Admit what you don't know."],
["Increased power has not clearly increased happiness.","Ask whether more power improves life."]],
"How did shared myths help sapiens?","They allowed large groups of strangers to cooperate."),

B("homo-deus","b-big","Homo Deus","Yuval Noah Harari","What happens when humans try to become gods?",[
["Humanity has made progress against famine, plague and war, so new goals emerge.","Ask what goals replace survival goals."],
["Future agendas may include immortality, happiness and god-like powers.","Consider the risks of these pursuits."],
["Humanism places human experience at the centre of meaning.","Notice how much you rely on feelings for decisions."],
["Data and algorithms may know us better than we know ourselves.","Reflect on what data reveals about you."],
["Dataism is a possible future belief system valuing data flow.","Consider how data shapes your choices."],
["These are possibilities, not prophecies.","Treat future scenarios as warnings, not destiny."]],
"What is Dataism?","A possible worldview that values data flow and information processing as the highest value."),

B("guns-germs-steel","b-big","Guns, Germs, and Steel","Jared Diamond","Geography shaped which societies gained power.",[
["Differences in societies' power arose from geography, not innate differences between peoples.","Look at environmental causes behind inequalities."],
["Domesticable plants and animals gave some regions an early start.","Notice how starting conditions shape outcomes."],
["Eurasia's east-west axis helped crops and ideas spread.","Consider how connections spread advantages."],
["Dense farming populations developed immunity to diseases that devastated others.","Note unintended advantages."],
["Food surpluses allowed specialists, technology and governments.","See how surplus enables complexity."],
["Some historians critique the approach as too deterministic.","Balance geography with human choices."]],
"Why did Eurasia's east-west axis matter?","Crops and animals spread more easily across similar latitudes and climates."),

B("outliers","b-big","Outliers","Malcolm Gladwell","Success depends on hidden advantages and timing.",[
["Success is shaped by opportunities, timing and cultural legacy, not just talent.","Identify the hidden advantages behind your wins."],
["Accumulated advantage: small early advantages grow over time.","Look for early chances to build momentum."],
["Extensive practice (the popularised 10,000 hours) is needed for mastery, though the number is simplified.","Commit to long practice, not a magic number."],
["Birth timing can affect opportunities.","Recognise timing in success stories."],
["Cultural legacies shape behaviour and outcomes.","Consider how culture influences you."],
["Opportunity, not just individual merit, explains outliers.","Create opportunities for others."]],
"What is accumulated advantage?","Small early advantages that grow over time into large differences."),

B("tipping-point","b-big","The Tipping Point","Malcolm Gladwell","Small things can cause big changes.",[
["Ideas and behaviours spread like epidemics, with tipping points.","Look for the moment trends accelerate."],
["The law of the few: connectors, mavens and salesmen spread ideas.","Identify connectors in your network."],
["The stickiness factor: memorable messages spread.","Make your message memorable."],
["The power of context: environment influences behaviour.","Change the environment to change behaviour."],
["Small changes can have big effects.","Test small changes."],
["Group size matters; smaller groups can coordinate better.","Keep groups small for cohesion."]],
"Who are connectors, mavens and salesmen?","People who spread ideas through networks, information and persuasion."),

B("talking-strangers","b-big","Talking to Strangers","Malcolm Gladwell","We misread people we don't know.",[
["We default to truth, assuming honesty, which usually helps but sometimes fails.","Be aware of default trust."],
["Transparency is assumed: we think behaviour reveals inner feelings, which often misleads.","Do not rely only on facial expressions."],
["Coupling: behaviours are linked to specific contexts.","Consider context when judging behaviour."],
["Misunderstandings between strangers can have tragic consequences.","Slow down judgments about strangers."],
["Humility helps in interpreting others.","Admit uncertainty about others' intentions."],
["Better policies consider these errors.","Design systems that allow for misreading."]],
"What is 'default to truth'?","The tendency to assume others are honest unless evidence overwhelms that assumption."),

B("zero-to-one","b-big","Zero to One","Peter Thiel","Create something new rather than copying.",[
["Going from zero to one means creating something new; one to n means copying.","Look for new solutions, not copies."],
["Monopolies with unique value capture more profit than competitors.","Find a niche you can dominate."],
["A contrarian question: what important truth do few agree with?","Answer that question for yourself."],
["Start small and dominate a niche before expanding.","Focus on a small market first."],
["Founders shape company culture and vision.","Define your mission early."],
["Plan deliberately rather than relying on luck.","Make a plan for the long term."]],
"What does 'zero to one' mean?","Creating something new rather than copying existing ideas."),

B("lean-startup","b-big","The Lean Startup","Eric Ries","Build, measure, learn, fast.",[
["Startups operate under extreme uncertainty.","Expect uncertainty and plan to learn."],
["Build a minimum viable product to test ideas quickly.","Create the simplest version to test."],
["Validated learning through experiments guides decisions.","Measure what customers actually do."],
["Build-measure-learn loops accelerate improvement.","Shorten your feedback loops."],
["Pivot or persevere based on data.","Decide based on evidence."],
["Innovation accounting measures progress.","Track key metrics for learning."]],
"What is a minimum viable product?","The simplest version of a product that allows testing key assumptions with real users."),

B("hooked","b-big","Hooked","Nir Eyal","How products build habits.",[
["The hook model: trigger, action, variable reward and investment.","Map a habit-forming app to this model."],
["External and internal triggers prompt use.","Notice internal triggers like boredom."],
["Actions must be easy.","Simplify desired actions."],
["Variable rewards create anticipation.","Recognise unpredictable rewards."],
["Investment, like data or effort, brings users back.","Notice how your effort keeps you hooked."],
["Ethics matter; use these techniques responsibly.","Check if a product helps or exploits."]],
"What are the four stages of the hook model?","Trigger, action, variable reward and investment."),

B("start-with-why","b-big","Start With Why","Simon Sinek","People buy why you do it.",[
["The golden circle: why, how, what.","Define your why."],
["Inspiring leaders communicate from why outward.","Explain purpose before features."],
["Manipulation through price or fear works short-term; inspiration builds loyalty.","Build loyalty with purpose."],
["Trust grows when values align.","Share values openly."],
["Clarity of why, discipline of how, consistency of what.","Align actions with purpose."],
["Movements spread through early adopters who share beliefs.","Find people who share your why."]],
"What is the golden circle?","A model with why at the centre, then how, then what."),
];
