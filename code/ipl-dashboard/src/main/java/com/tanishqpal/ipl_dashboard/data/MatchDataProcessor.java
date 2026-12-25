package com.tanishqpal.ipl_dashboard.data;

import java.time.LocalDate;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import org.springframework.batch.infrastructure.item.ItemProcessor;

import com.tanishqpal.ipl_dashboard.model.Match;

public class MatchDataProcessor implements ItemProcessor<MatchInput, Match> {

  private static final Logger log = LoggerFactory.getLogger(MatchDataProcessor.class);

  @Override
  public Match process(final MatchInput matchInput) {

    final Match transformedMatch = new Match();
    transformedMatch.setId(Long.parseLong(matchInput.getId()));
    transformedMatch.setCity(matchInput.getCity());
    transformedMatch.setDate(LocalDate.parse(matchInput.getDate()));
    transformedMatch.setPlayerOfMatch(matchInput.getPlayer_of_match());
    transformedMatch.setVenue(matchInput.getVenue());
    // setting team 1 and team 2 depending on he innings order

    String firstInningsTeam, secondInningsTeam;

    if ("bat".equals(matchInput.getToss_decision())) {
      firstInningsTeam = matchInput.getToss_winner(); // batting team
      secondInningsTeam = matchInput.getToss_winner().equals(matchInput.getTeam1()) ? matchInput.getTeam2()
          : matchInput.getTeam1(); // bowling team
    } else {
      secondInningsTeam = matchInput.getToss_winner(); // bowling team
      firstInningsTeam = matchInput.getToss_winner().equals(matchInput.getTeam1()) ? matchInput.getTeam2()
          : matchInput.getTeam1(); //batting
    }
    transformedMatch.setTeam1(firstInningsTeam);
    transformedMatch.setTeam2(secondInningsTeam);

    transformedMatch.setTossWinner(matchInput.getToss_winner());
    transformedMatch.setTossDecision(matchInput.getToss_decision());
    transformedMatch.setMatchWinner(matchInput.getWinner());
    transformedMatch.setResult(matchInput.getResult());
    transformedMatch.setResultMargin(matchInput.getResult_margin());
    transformedMatch.setUmpire1(matchInput.getUmpire1());
    transformedMatch.setUmpire2(matchInput.getUmpire2());
    // data transformed

    return transformedMatch;
  }

}