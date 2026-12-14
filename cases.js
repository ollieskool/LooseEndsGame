"use strict";

// The letters are original questions about scenes in the novels. The short
// version of each predicate is what the player types onto the reply sheet.
function predicate(role, text, typed) {
  return { role, text, typed };
}

function reading(text, needs, reason) {
  return { text, needs, reason };
}

function objection(text, reason) {
  return { text, reason };
}

const VALIS = "VALIS";
const INVASION = "The Divine Invasion";
const ARCHER = "The Transmigration of Timothy Archer";

const CASES = [
  {
    book: VALIS,
    title: "The pink beam",
    scene: "Christopher’s examination",
    letter: "After a flash of pink light, Horselover Fat can name the illness his son’s doctor has missed for five years. Fat says God told him. How much of that story can the doctor verify?",
    facts: [
      predicate("source", "Phil calls Fat’s account a journal. Fat calls it his exegesis.", "Fat calls his journal an exegesis."),
      predicate("before", "Before the exam, Fat names a right inguinal hernia.", "Fat names the hernia in advance."),
      predicate("pain", "Fat’s son Christopher has been in pain since birth.", "The pain dates back to birth."),
      predicate("exam", "The doctor finds the hernia on the side Fat specified.", "The exam confirms the right side."),
      predicate("light", "Fat says the light left him blind for a while.", "Fat reports temporary blindness."),
      predicate("risk", "The surgeon tells the parents that the boy’s life was at risk.", "The surgeon confirms the danger."),
      predicate("recovery", "After the operation, Christopher stops complaining of pain.", "Surgery relieves the pain.")
    ],
    choices: [
      objection("The boy’s complaints told Fat where to find the hernia.", "The pain tells a parent something is wrong. How would it tell him which side the hernia was on?"),
      reading("Fat was right about the nature and location of the illness.", ["before", "exam"], "Suppose the doctor had found the hernia on the left. Fat would have had some explaining to do. He named the right side in advance, and the examination bore him out. As for who told him, we still have only Fat’s word."),
      objection("The doctor can confirm that God sent the message.", "A doctor could have found the same hernia if Fat had heard the news from a neighbor. What result of the exam would distinguish the two sources?")
    ],
    hints: {
      before: "What did Fat commit to before the doctor looked?",
      exam: "Which finding could have proved Fat wrong?"
    }
  },
  {
    book: INVASION,
    title: "The music won’t stop",
    scene: "The opening at Cry-Labs",
    letter: "Herb Asher stops his tape of Linda Fox. He still hears Fiddler on the Roof, arranged for eighty-seven strings. He shuts off the whole stereo. The strings play on. Where’s the orchestra?",
    facts: [
      predicate("tape", "Herb suspects a bad recording of Linda Fox.", "Herb suspects his recording."),
      predicate("shared", "Everyone in suspension at Cry-Labs hears the same music.", "The other patients hear it too."),
      predicate("dome", "In his frozen sleep Herb thinks he’s back in his old dome.", "Herb relives life in the dome."),
      predicate("ship", "The mother ship has a copy of the musical on video.", "The ship has the film on tape."),
      predicate("signal", "A 50,000-watt FM station operates next to Cry-Labs.", "A powerful FM station is nearby."),
      predicate("location", "Herb’s body is in a warehouse on Earth, far from the dome.", "Herb’s body is on Earth."),
      predicate("signal", "The station beside the warehouse broadcasts easy listening around the clock.", "Easy listening airs next door.")
    ],
    choices: [
      reading("The lab equipment picks up a local broadcast.", ["signal", "shared"], "One transmitter can account for a whole warehouse full of listeners. Herb can shut off the stereo in the dome he remembers. The switch he’d need is back on Earth, at Cry-Labs."),
      objection("A second track bled onto Herb’s Linda Fox tape.", "Linda Fox goes quiet when Herb stops the tape. A second track on the same tape would go quiet with her."),
      objection("The mother ship is piping its copy of the film into the dome.", "Owning the movie gives the ship something to play. Who else can hear these particular strings, and where are those listeners?")
    ],
    hints: {
      signal: "Look for a source of music close to Herb’s body.",
      shared: "Who would still hear the music if Herb woke up?"
    }
  },
  {
    book: ARCHER,
    title: "The broken mirrors",
    scene: "Kirsten’s account of the London flat",
    letter: "In London, Tim and Kirsten keep waking up to broken mirrors. They think Tim’s dead son Jeff has been in the flat. Angel will grant them every last broken mirror. Why won’t she grant them Jeff?",
    facts: [
      predicate("prior", "Tim and Kirsten already suspect Jeff before they consult a medium.", "They suspect Jeff before the visit."),
      predicate("message", "The medium says Jeff forgives them.", "The medium speaks of forgiveness."),
      predicate("effects", "They find the glass broken without hearing it shatter.", "They find the damage afterward."),
      predicate("book", "Tim has an advance for a book about contact with the dead.", "A publisher has paid an advance."),
      predicate("cause", "Neither of them sees who breaks the mirrors.", "Nobody sees the mirrors break."),
      predicate("hair", "Kirsten says her hair caught fire sixteen times.", "Kirsten reports sixteen fires."),
      predicate("analogy", "Angel recalls that a loud pop alone can’t identify a car backfiring.", "A pop has several possible causes.")
    ],
    choices: [
      objection("Tim’s book contract gives him a motive to stage the damage.", "The advance explains why Tim might want a good story. Angel’s objection still holds if he tells the whole truth. Try granting him the damage."),
      objection("Forgiveness rules Jeff out. He’d have no reason to break glass.", "The medium supplies the message of forgiveness. You’d have to take his word for Jeff’s intentions to make that argument."),
      reading("They’ve mistaken a recurring effect for evidence of who caused it.", ["effects", "cause"], "Give them a hundred broken mirrors. What’s still missing is a reason why only Jeff could have broken them. Angel could believe every word about the damage and go on doubting the ghost.")
    ],
    hints: {
      effects: "Which part of the story could Angel accept on their word?",
      cause: "What would they have had to see to name the culprit?"
    }
  },
  {
    book: VALIS,
    title: "Two places at once",
    scene: "The fish pendant and Thomas",
    letter: "Fat asks about the gold fish on a delivery woman’s necklace. An instant later he remembers being hunted in ancient Rome. He calls the other man in his head Thomas. Whose memory is it?",
    facts: [
      predicate("cue", "The woman tells Fat the fish was a sign among early Christians.", "She explains the Christian sign."),
      predicate("now", "Fat insists that Thomas is alive in Rome at this very moment.", "Thomas lives in Fat’s present."),
      predicate("tooth", "Fat is still dazed after having a wisdom tooth out.", "Fat is recovering from surgery."),
      predicate("flash", "The first glimpse of Rome comes the instant she explains the fish.", "Her words bring on the flashback."),
      predicate("overlay", "In March, Fat sees the ancient city and modern California together.", "Both places appear at once."),
      predicate("now", "Fat rejects Phil’s suggestion that he once lived as Thomas.", "Fat rules out a former life."),
      predicate("flash", "Phil thinks the sign and the woman’s words woke dormant circuits in Fat’s brain.", "Phil links her words to the memory.")
    ],
    choices: [
      reading("Her words could have prompted a vision of Fat as an early Christian.", ["cue", "flash"], "The gold shape puzzles Fat until the woman tells him who used it. Then he remembers being one of those people. The timing gives us a reason for the particular scene he sees, even if we can’t say whose memory it is."),
      objection("Fat thinks he died as Thomas and was born again in California.", "That’s Phil’s first guess too. Listen to the tense Fat uses when he talks about Thomas."),
      reading("In Fat’s account, two lives are running at the same time.", ["now", "overlay"], "A past life ought to be over. Thomas is still going about his business in Rome while Fat is in California. For Fat the two cities overlap because the two men are alive at once.")
    ],
    hints: {
      cue: "Where did the early Christians enter the conversation?",
      flash: "When, exactly, did the first memory arrive?",
      now: "Does Fat think Thomas is dead?",
      overlay: "What does Fat see when the two periods overlap?"
    }
  },
  {
    book: INVASION,
    title: "The missing name",
    scene: "Emmanuel and Zina at school",
    letter: "A schoolboy named Emmanuel claims to remember taking the prophet Elijah up to heaven. His classmate Zina helps him finish the story. Could he be repeating something she just told him?",
    facts: [
      predicate("name", "When Emmanuel stalls over the other man’s name, Zina supplies Elisha.", "Zina supplies Elisha’s name."),
      predicate("word", "Zina writes the Hebrew word HAYAH on a piece of paper.", "Zina writes HAYAH."),
      predicate("before", "Before Zina names Elisha, Emmanuel says he took Elijah up to spare him death.", "Emmanuel recalls taking Elijah up."),
      predicate("after", "Emmanuel feels a flash of recognition when he sees the Hebrew word.", "The word sparks recognition."),
      predicate("tutor", "Elias has been trying to teach Emmanuel about his past.", "Elias has been teaching him."),
      predicate("chalk", "By the time Zina picks up the chalk, Emmanuel has finished the story.", "The chalk comes after the story."),
      predicate("elias", "Zina tells the boy that Elias is the Greek form of the prophet’s name.", "Zina explains the name Elias.")
    ],
    choices: [
      objection("Seeing HAYAH brings the story of Elijah back to him.", "The word does stir a memory. Check what Emmanuel has already told Zina by the time she picks up the chalk."),
      reading("Zina prompts a name in a memory Emmanuel has already begun to tell.", ["before", "name"], "Cover up Zina’s next line. The boy has already remembered why he intervened and describes the act as his own. What he can’t get out is the name of the man walking beside Elijah. That’s the part she supplies."),
      objection("Zina tells him the story and he casts himself in God’s role.", "Who first uses the first person to describe taking Elijah up? That little pronoun matters more here than the names.")
    ],
    hints: {
      before: "Which part can Emmanuel tell before Zina fills the gap?",
      name: "Look for the precise point at which Zina helps him."
    }
  },
  {
    book: VALIS,
    title: "Under the taxi",
    scene: "The drive home from the film VALIS",
    letter: "In the film VALIS a taxi runs over something on West Alameda. Phil thinks it’s the satellite they’ve been looking for. Kevin could have sworn it was a beer can. How do you mistake one for the other?",
    facts: [
      predicate("flash", "A shot of the satellite in the sky lasts only a fraction of a second.", "The sky shot is a flash cut."),
      predicate("antennae", "Kevin recalls bent aerials sticking out of the object in the gutter.", "The crushed object has aerials."),
      predicate("calendar", "One image of the satellite turns up on a wall calendar.", "It appears on a calendar."),
      predicate("sound", "When the taxi hits the object, it rattles like an empty beer can.", "It sounds like a beer can."),
      predicate("laser", "Phil and Kevin discuss the afterimages left by the film’s lasers.", "They discuss laser afterimages."),
      predicate("sound", "Kevin says the clatter made him picture a beer can.", "Kevin heard a can and saw one."),
      predicate("label", "Kevin remembers lettering on the object but can’t make it out.", "The lettering is hard to read.")
    ],
    choices: [
      reading("The soundtrack made the satellite pass for street litter.", ["sound", "antennae"], "Put that little metal shape in a gutter and give it the right rattle. Most of us would supply the beer can ourselves. Then Phil brings up the taxi and Kevin remembers a detail the soundtrack had talked him out of seeing. Since when does a beer can have antennas?"),
      objection("A flash cut made the street shot too short to register.", "Kevin does miss a flash cut on his first viewing. Where was the camera pointing for that one?"),
      objection("An afterimage of the satellite fell across an ordinary can.", "They discuss afterimages, but neither man describes one hovering over the street. What did Kevin actually remember about the object?")
    ],
    hints: {
      antennae: "Which part of the object would look odd on a beer can?",
      sound: "Which sense told Kevin what to expect in the gutter?"
    }
  },
  {
    book: ARCHER,
    title: "Dinner in Berkeley",
    scene: "Angel questions Bill on the bridge",
    letter: "Bill Lundborg says the late Bishop Archer now shares his mind. Then he tells Angel what the bishop asked her over a private dinner. She’s so shaken she stops the car on a bridge. Does that put Tim in the car with them?",
    facts: [
      predicate("gap", "Bill can’t say what they ate when Angel asks him.", "Bill can’t recall the meal."),
      predicate("language", "Bill says he sometimes catches Tim thinking in Greek.", "Bill reports thoughts in Greek."),
      predicate("invitation", "Bill knows Tim asked Angel to go to Israel with him.", "Bill knows about the invitation."),
      predicate("fear", "Bill fears being sent back to the hospital if he tells people.", "Bill fears another hospital stay."),
      predicate("gap", "Bill knows the city but can’t place the restaurant within Berkeley.", "Bill can’t locate the restaurant."),
      predicate("invitation", "Bill knows Angel refused the trip because she had plans in Berkeley.", "Bill knows why Angel declined."),
      predicate("language", "Bill mistakes a Greek phrase Angel gives him for Latin.", "He mistakes Greek for Latin.")
    ],
    choices: [
      objection("Bill’s Greek suggests he inherited the bishop’s education.", "Bill describes overhearing Greek thoughts. Can he make use of Tim’s Greek when Angel gives him a phrase?"),
      objection("Bill can recall the dinner from Tim’s point of view.", "Try Angel’s test. Someone who was there might remember the room or the meal. What happens when she asks for details like those?"),
      reading("Bill knows the part Tim might have told a friend afterward.", ["invitation", "gap"], "If someone turned down a trip to Israel with you, you might tell a friend about it. Would you mention what you had for dinner? Bill’s memory has just the gaps you’d expect in a story told secondhand. Angel still has to guess whether Tim told him.")
    ],
    hints: {
      invitation: "What part of the conversation might Tim have repeated?",
      gap: "Find a detail that distinguishes hearing the story from sitting at the table."
    }
  },
  {
    book: VALIS,
    title: "The call from Tokyo",
    scene: "The last pages of VALIS",
    letter: "Phil told us at the outset that he is Horselover Fat. Now he’s home watching television and Fat is calling him from Tokyo. How do you account for a man who can telephone himself?",
    facts: [
      predicate("relief", "Phil hangs up feeling better just for having heard Fat’s voice.", "Hearing Fat cheers Phil up."),
      predicate("device", "Phil says writing about himself in the third person gives him distance.", "Phil writes himself as “he.”"),
      predicate("destination", "Fat plans to look for the Savior in Micronesia.", "Fat plans to search Micronesia."),
      predicate("divide", "While Fat travels in search of a sign, Phil waits for one at home.", "Fat travels while Phil waits."),
      predicate("news", "Fat sounds well and full of energy. He is still looking for the Savior.", "Fat sounds well but is still looking."),
      predicate("divide", "After Sophia dies, Phil once again tells the story as a conversation with Fat.", "The two voices return after Sophia."),
      predicate("relief", "Phil wonders if his new faith in people came from the call.", "Phil links the call with renewed trust.")
    ],
    choices: [
      reading("Phil has given his restless half the other end of the line.", ["device", "divide"], "On paper it takes a change of pronoun to put some distance between Phil and Fat. By the last pages Dick has put the Pacific Ocean between them. The telephone lets Phil keep up both ends of the argument."),
      reading("Phil gets to hear that the part of him still looking is well.", ["news", "relief"], "Listen to what actually improves for Phil. Fat hasn’t found the Savior. He sounds good. For a man who has spent the book losing people, it matters that he can still pick up the phone and hear that voice."),
      objection("The Tokyo call establishes that Fat has a body of his own.", "Everything we know about both ends of this call comes from the same narrator. Who else places Fat in Tokyo?")
    ],
    hints: {
      device: "Why did Phil start calling himself “he” in the first place?",
      divide: "What does the split let the narrator do in two places at once?",
      news: "What news can Fat give Phil even though his search continues?",
      relief: "Compare Phil’s mood before and after the call."
    }
  }
];
