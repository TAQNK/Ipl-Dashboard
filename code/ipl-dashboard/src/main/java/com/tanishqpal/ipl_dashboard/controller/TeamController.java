package com.tanishqpal.ipl_dashboard.controller;

import org.springframework.web.bind.annotation.RestController;

import com.tanishqpal.ipl_dashboard.model.Team;
import com.tanishqpal.ipl_dashboard.repository.TeamRepository;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
// controller that will serve the /team/team-name endpoint 
@RestController
public class TeamController {

    private final TeamRepository teamRepository;

    public TeamController(TeamRepository teamRepository) {
        this.teamRepository = teamRepository;
    }

    @GetMapping("/team/{teamName}")
public Team getTeam(@PathVariable("teamName") String teamName) {

    System.out.println("Total teams in DB: " + teamRepository.count());

    // teamRepository.findAll().forEach(team ->
    //     System.out.println("DB team: [" + team.getTeamName() + "]")
    // );

    return teamRepository.findByTeamName(teamName);
}
}
