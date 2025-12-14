/* Task 1: Compile Participant Details with Shorthand Property Names */
const name = "Alex";
const age = 28;
const studyField = "Biology";

const participant = {
  name,
  age,
  studyField
};

console.log(`Participant: ${name}, Age: ${age}, Study Field: ${studyField}`);


/* Task 2: Implement a Shorthand Function for Participant Info */
const participantCopy = {
  ...participant,
  displayInfo() {
    console.log(
      `Participant: ${this.name}, Age: ${this.age}, Study Field: ${this.studyField}`
    );
  }
};

participantCopy.displayInfo();


/* Task 3: Implement a Same Shorthand Arrow Function for Participant Info */
const participantAnotherCopy = {
  ...participant,
  displayInfo: () => {
    console.log(
      `Participant: ${this.name}, Age: ${this.age}, Study Field: ${this.studyField}`
    );
  }
};

participantAnotherCopy.displayInfo();

/*
 * Observations:
 * Arrow functions do not have their own `this`.
 * The `this` keyword refers to the surrounding (global) scope,
 * so the participant properties are undefined.
 */


/* Task 4: Using Computed Property Names */
function updateParticipantInfo(participant, key, value) {
  return {
    ...participant,
    [key]: value
  };
}

const updatedParticipant = updateParticipantInfo(
  participant,
  "projectTitle",
  "Biology Research Study"
);

console.log(updatedParticipant);
