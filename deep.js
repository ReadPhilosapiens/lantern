'use strict';
// "Read further" deep dives for the 20 concept lessons. Original writing.
const DEEP = {
'loss-aversion': {
 p: ['The idea comes from prospect theory, published by Daniel Kahneman and Amos Tversky in 1979. They showed that people do not judge outcomes by final wealth but as gains or losses from a reference point, and that the loss side of the curve is steeper. Most estimates put losses at about 1.5 to 2.5 times the weight of equal gains.',
     'A close cousin is the endowment effect. In a well-known 1990 study, students given a coffee mug asked for roughly twice as much to sell it as other students would pay to buy it. Owning something turns giving it up into a loss.',
     'In markets it appears as the disposition effect: investors tend to sell winners too early and hold losers too long, because selling a loser makes the loss final. Researchers still debate how large and universal loss aversion is, especially for small stakes, but the pattern in real decisions is well documented.'],
 more: ['Thinking, Fast and Slow (Kahneman)', 'Misbehaving (Richard Thaler)'], wiki: 'Loss aversion' },
'intermittent-reward': {
 p: ['B. F. Skinner studied how the timing of rewards shapes behaviour. Of his reinforcement schedules, the variable-ratio schedule, where a reward comes after an unpredictable number of actions, produced the highest and most persistent response rates, and behaviour on it was the slowest to fade when rewards stopped.',
     'Later neuroscience added a mechanism. Wolfram Schultz found that dopamine neurons fire most strongly to rewards that are unexpected; once a reward is fully predictable, the response shifts to the cue and the reward itself becomes less exciting. Uncertainty keeps the system engaged.',
     'In relationships, researchers have linked inconsistent warmth and coldness to unusually strong attachment, sometimes called trauma bonding. The same logic explains why checking a feed or a phone is hard to stop: the next check might be the good one.'],
 more: ['Dopamine Nation (Anna Lembke)', 'Hooked (Nir Eyal), read as a defence'], wiki: 'Reinforcement' },
'dissonance': {
 p: ['Leon Festinger proposed cognitive dissonance theory in 1957. Earlier he and colleagues had studied a group whose prophecy of the end of the world failed; instead of abandoning the belief, many members became more committed and began recruiting.',
     'In a classic 1959 experiment, people paid one dollar to tell others a boring task was fun later rated it as more enjoyable than people paid twenty dollars. With little outside justification for the lie, they changed their attitude to match their action.',
     'Effort justification works the same way: people who endure a harder initiation to join a group tend to value the group more. The practical lesson is that the moment you most need to admit a mistake is the moment the mind works hardest to explain it away.'],
 more: ['Mistakes Were Made (But Not by Me) (Carol Tavris & Elliot Aronson)', 'When Prophecy Fails (Festinger et al.)'], wiki: 'Cognitive dissonance' },
'spotlight': {
 p: ['Thomas Gilovich and colleagues named the spotlight effect in 2000. In one study, students wore an embarrassing T-shirt into a room of peers; they predicted about half would notice it, while in fact roughly a quarter did.',
     'A related bias is the illusion of transparency: people overestimate how much their inner states, such as nervousness, show to others. Speakers who feel anxious are usually rated as calmer than they believe they look.',
     'Both biases come from anchoring on your own experience and adjusting too little for the fact that others are busy with themselves. Knowing about the illusion of transparency has been shown to reduce speaking anxiety in some studies.'],
 more: ['How We Know What Isn’t So (Thomas Gilovich)'], wiki: 'Spotlight effect' },
'helplessness': {
 p: ['Martin Seligman and Steven Maier described learned helplessness in the late 1960s, in experiments where animals exposed to shocks they could not control later failed to escape shocks they could control.',
     'In 2016 the same two researchers revisited the theory. Neuroscience suggested that passivity in the face of prolonged bad events is the default response, and that what is learned is the detection of control, which then dampens that default. In other words, people do not so much learn helplessness as fail to learn that they have control.',
     'Seligman later linked this to explanatory style: people who explain setbacks as permanent, pervasive and personal are more prone to giving up and to low mood. Explanatory style can be trained, which is the basis of his work on learned optimism.'],
 more: ['Learned Optimism (Martin Seligman)'], wiki: 'Learned helplessness' },
'dichotomy-control': {
 p: ['The clearest statement comes from Epictetus, a former slave who became a Stoic teacher. His student Arrian recorded his teaching in a short handbook, the Enchiridion, which opens by dividing things into what is up to us and what is not.',
     'The archer image appears in Cicero’s account of Stoic ethics: the archer does everything in his power to shoot well, but hitting the target is not fully his. The Stoics argued that virtue lies in the aim, not the hit.',
     'Modern therapy borrowed this. Albert Ellis and Aaron Beck, founders of approaches that became cognitive behavioural therapy, credited Stoic ideas that disturbance comes from our judgments about events.'],
 more: ['Enchiridion (Epictetus)', 'How to Think Like a Roman Emperor (Donald Robertson)'], wiki: 'Dichotomy of control' },
'bad-faith': {
 p: ['Jean-Paul Sartre developed bad faith in Being and Nothingness (1943). His view was that humans have no fixed essence handed to them in advance; we become what we make of ourselves through choices.',
     'Besides the waiter, Sartre describes a woman on a date who leaves her hand in a man’s hand while acting as if she had not noticed, avoiding the choice to accept or refuse. Bad faith is that kind of half-deliberate not-knowing.',
     'Sartre also warns about the opposite error: pretending you are pure freedom with no facts about you at all. Good faith means owning both your situation and your freedom within it.'],
 more: ['Existentialism Is a Humanism (Sartre)', 'At the Existentialist Café (Sarah Bakewell)'], wiki: 'Bad faith (existentialism)' },
'amor-fati': {
 p: ['Nietzsche introduces amor fati in The Gay Science (1882) and returns to it in Ecce Homo, calling it his formula for greatness: wanting nothing to be different, not forward, not backward.',
     'It connects to his thought experiment of eternal recurrence: imagine you had to live this exact life again and again forever. Would that be a curse or something you could affirm? Amor fati is the attitude that could say yes.',
     'The idea echoes the Stoics, who taught acceptance of what happens, but Nietzsche pushes past acceptance to love. Critics note it can slide into passivity; Nietzsche meant it as the opposite, an active embrace that turns everything into material.'],
 more: ['The Gay Science (Nietzsche)', 'Ecce Homo (Nietzsche)'], wiki: 'Amor fati' },
'via-negativa': {
 p: ['The term comes from apophatic theology, which describes God only by what God is not, because positive descriptions were thought to limit the infinite. Thinkers such as Pseudo-Dionysius developed this tradition.',
     'Nassim Taleb brought the phrase into everyday use in Antifragile, arguing that removing harmful things (smoking, debt, bad habits) is often more reliable than adding supposed benefits, whose side effects are unknown.',
     'There is evidence for the bias it corrects. A 2021 study in Nature found that people asked to improve a design, a recipe or a plan systematically overlooked subtractive solutions and defaulted to adding things.'],
 more: ['Subtract (Leidy Klotz)', 'Antifragile (Nassim Taleb)'], wiki: 'Apophatic theology' },
'memento-mori': {
 p: ['Seneca, Epictetus and Marcus Aurelius all used reflection on death to sharpen priorities. Seneca suggested ending each day as though life might end, so that any tomorrow is a bonus.',
     'The practice appears across traditions: medieval and Renaissance art used skulls and hourglasses, and Buddhist practice includes contemplation of impermanence. Heidegger later argued that facing our own death is what lets us live authentically.',
     'Psychology has studied the reverse side too. Terror management theory suggests unexamined fear of death can make people cling harder to status and group identity. Deliberate, calm reflection on mortality tends to push people toward intrinsic goals instead.'],
 more: ['Four Thousand Weeks (Oliver Burkeman)', 'Being Mortal (Atul Gawande)'], wiki: 'Memento mori' },
'survivorship': {
 p: ['The plane story comes from Abraham Wald, a statistician in the Statistical Research Group at Columbia University during World War II. His analysis showed how to account for the aircraft that never returned.',
     'Survivorship bias also distorts finance. When databases drop funds that closed after poor performance, the average return of surviving funds looks higher than investors actually experienced.',
     'The bias is everywhere success is visible and failure is quiet: start-ups, diets, trading strategies, career advice. The fix is to ask about the denominator: how many tried, not just how many made it.'],
 more: ['How Not to Be Wrong (Jordan Ellenberg)', 'Fooled by Randomness (Nassim Taleb)'], wiki: 'Survivorship bias' },
'motte-bailey': {
 p: ['Philosopher Nicholas Shackel named the motte-and-bailey doctrine in a 2005 paper criticising some academic writing that made bold claims but retreated to trivial ones when challenged.',
     'The writer Scott Alexander popularised it online in 2014, and it became a standard term in debates about argument quality.',
     'It is a form of equivocation: one phrase quietly carries two meanings. The defence is to pin down definitions early, and to notice when you use the move yourself.'],
 more: ['The Scout Mindset (Julia Galef)'], wiki: 'Motte-and-bailey fallacy' },
'base-rate': {
 p: ['Kahneman and Tversky demonstrated base rate neglect with problems like the taxi-cab case, in which people heavily weighted a witness’s reliability and ignored how common each taxi colour was in the city.',
     'The formal correction is Bayes’ theorem: combine the prior probability (the base rate) with how strongly the evidence points one way.',
     'Gerd Gigerenzer showed that doctors and patients reason far better when probabilities are written as natural frequencies, such as 10 out of 1,000 people, rather than percentages. Converting to counts is the easiest practical fix.'],
 more: ['Calculated Risks / Reckoning with Risk (Gerd Gigerenzer)'], wiki: 'Base rate fallacy' },
'steelman': {
 p: ['Steelmanning is a modern name for the older principle of charity: interpret an argument in its most reasonable form before evaluating it.',
     'Philosopher Daniel Dennett, drawing on the game theorist Anatol Rapoport, recommended a sequence: restate the other view so well they would wish they had put it that way, list points of agreement, say what you learned from them, and only then criticise.',
     'John Stuart Mill made a related point in On Liberty: someone who knows only their own side of a case knows little even of that.'],
 more: ['Intuition Pumps and Other Tools for Thinking (Daniel Dennett)', 'On Liberty (John Stuart Mill)'], wiki: 'Principle of charity' },
'second-order': {
 p: ['In 1850 the economist Frédéric Bastiat wrote an essay on what is seen and what is not seen, arguing that bad economists look only at visible, immediate effects while good ones also trace the hidden later ones.',
     'Investor Howard Marks calls this second-level thinking: first-level thinking says a company is good so buy its shares; second-level thinking asks whether everyone already believes that and what is priced in.',
     'Policies often fail at second order. A frequently told story, possibly exaggerated, describes a bounty on cobras that led people to breed cobras, producing more snakes. Whether or not it happened exactly so, the pattern is common enough to have a name: the cobra effect.'],
 more: ['The Most Important Thing (Howard Marks)', 'That Which Is Seen, and That Which Is Not Seen (Bastiat)'], wiki: 'Unintended consequences' },
'process-outcome': {
 p: ['Poker player Annie Duke calls the error of judging by results resulting. Decision science makes the same split: a good decision has high expected value given the information available; a good outcome is partly luck.',
     'In trading, an edge is a statistical property of many trades. Even a strong edge loses often, and a long losing streak is mathematically normal. Judging the method after a handful of trades means judging noise.',
     'Trading coaches such as Brett Steenbarger recommend process goals, journalling whether each rule was followed, because the process is the only part fully under your control.'],
 more: ['Thinking in Bets (Annie Duke)', 'The Daily Trading Coach (Brett Steenbarger)'], wiki: 'Outcome bias' },
'revenge-trading': {
 p: ['Poker players call this state tilt: after a bad beat, emotion takes over and decisions deteriorate. Traders experience the same thing after a loss.',
     'George Loewenstein described the hot-cold empathy gap: when calm we underestimate how much strong emotion will change our behaviour, so we fail to prepare for it.',
     'This is why pre-commitment works. A daily loss limit or a rule to stop after a fixed number of losses is a Ulysses contract, a decision made in a cold state that binds you in a hot one.'],
 more: ['Trading in the Zone (Mark Douglas)', 'The Daily Trading Coach (Brett Steenbarger)'], wiki: 'Tilt (poker)' },
'position-sizing': {
 p: ['Losses and gains are not symmetric. A 10% drawdown needs about an 11% gain to recover; a 50% drawdown needs a 100% gain. Large losses are disproportionately hard to come back from.',
     'Risk of ruin, the probability that a series of losses wipes out the account, rises sharply with the percentage risked per trade, even when the strategy has a positive edge.',
     'The Kelly criterion, from a 1956 paper by John Kelly, gives a mathematically optimal bet size for long-run growth when the edge is known. Because real edges are uncertain, many traders use a fraction of Kelly or a small fixed percentage instead.'],
 more: ['Fortune’s Formula (William Poundstone)', 'Trade Your Way to Financial Freedom (Van Tharp)'], wiki: 'Kelly criterion' },
'recency-bias': {
 p: ['Tversky and Kahneman described the belief in the law of small numbers: people expect small samples to reflect the overall pattern far more closely than they do.',
     'The hot hand is a famous test case. A 1985 study found no streak effect in basketball shooting; later work in 2018 identified a statistical flaw in that analysis and found a small real effect. The lesson for traders is that streaks are mostly, though not always entirely, noise.',
     'Practical defence: decide in advance the sample size needed before changing a rule, and evaluate with the full journal rather than the last week.'],
 more: ['Thinking, Fast and Slow (Kahneman)', 'Fooled by Randomness (Taleb)'], wiki: 'Recency bias' },
'plan-before-open': {
 p: ['Psychologist Peter Gollwitzer studied implementation intentions, plans in the form if situation X happens, I will do Y. Across many studies they substantially raise follow-through compared with goals alone.',
     'Atul Gawande documented how simple checklists cut errors in surgery and aviation, where skilled people still miss steps under pressure.',
     'A pre-session trading plan combines both: if-then rules for your setups, and a checklist that must be passed before any order, written while you are calm.'],
 more: ['The Checklist Manifesto (Atul Gawande)', 'Trading in the Zone (Mark Douglas)'], wiki: 'Implementation intention' }
};
