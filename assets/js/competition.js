/**
 * LeFun Learning Platform - Inter-School Competition Portal Scripts
 * Powers Competition Hub, Live Olympiad Arena, Score Calculation, and School Rankings
 */

const CompetitionApp = {
  activeComp: null,

  initArena(compId) {
    this.activeComp = StorageService.getCompetitionById(compId) || StorageService.getCompetitions()[0];
    return this.activeComp;
  },

  registerStudentForComp(compId) {
    const success = StorageService.registerForCompetition(compId);
    if (success) {
      showToast('Registration Confirmed', 'You have been enrolled in the Inter-School Olympiad!', 'success');
      return true;
    }
    return false;
  }
};
