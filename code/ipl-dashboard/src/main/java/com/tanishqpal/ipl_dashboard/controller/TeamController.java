package com.tanishqpal.ipl_dashboard.controller;

import org.springframework.web.bind.annotation.RestController;

import com.tanishqpal.ipl_dashboard.model.Team;
import com.tanishqpal.ipl_dashboard.repository.TeamRepository;
import com.tanishqpal.ipl_dashboard.repository.MatchRepository;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@RestController
@CrossOrigin
public class TeamController {

    private final MatchRepository matchRepository;
    private final TeamRepository teamRepository;

    public TeamController(TeamRepository teamRepository, MatchRepository matchRepository) {
        this.teamRepository = teamRepository;
        this.matchRepository = matchRepository;
    }

    @GetMapping("/team/{teamName}")
    public Team getTeam(@PathVariable("teamName") String teamName) {

        System.out.println("Total teams in DB: " + teamRepository.count());


        Team team = teamRepository.findByTeamName(teamName);
        team.setMatches(matchRepository.findLatestMatchesByTeam(teamName, 5));

        return team;
    }
}
