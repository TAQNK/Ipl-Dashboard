package com.tanishqpal.ipl_dashboard.controller;

import org.springframework.web.bind.annotation.RestController;

import com.tanishqpal.ipl_dashboard.model.Team;
import com.tanishqpal.ipl_dashboard.model.Match;
import com.tanishqpal.ipl_dashboard.repository.TeamRepository;
import com.tanishqpal.ipl_dashboard.repository.MatchRepository;

import java.time.LocalDate;
import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;


@RestController
@CrossOrigin
public class TeamController {

    private final MatchRepository matchRepository;
    private final TeamRepository teamRepository;

    public TeamController(TeamRepository teamRepository, MatchRepository matchRepository) {
        this.teamRepository = teamRepository;
        this.matchRepository = matchRepository;
    }

    @GetMapping("/team")
    public Iterable<Team> getAllTeam() {
        return this.teamRepository.findAll();
    }
    @GetMapping("/team/{teamName}")
    public Team getTeam(@PathVariable("teamName") String teamName) {

        System.out.println("Total teams in DB: " + teamRepository.count());


        Team team = teamRepository.findByTeamName(teamName);
        team.setMatches(matchRepository.findLatestMatchesByTeam(teamName, 5));

        return team;
    }

   
    @GetMapping("/team/{teamName}/matches")
    public List<Match> getMatchesForTeam(@PathVariable String teamName, @RequestParam int year) {
        LocalDate startDate = LocalDate.of(year, 1, 1);
        LocalDate endDate = LocalDate.of(year + 1, 1, 1);
        return this.matchRepository.getByTeam1AndDateBetweenOrTeam2AndDateBetweenOrderByDateDesc(
            teamName,
            startDate,
            endDate,
            teamName , startDate , endDate
            );
    }
    
}
