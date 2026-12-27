package com.tanishqpal.ipl_dashboard.repository;

import java.util.List;

import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;

import org.springframework.data.repository.CrudRepository;

import com.tanishqpal.ipl_dashboard.model.Match;

public interface MatchRepository extends  CrudRepository<Match , Long>{

    //finding the latest matches but match table have match [team1 vs team2]
    //so jpa find the teamName in team1 and in team2 as well
    
    List<Match> getByTeam1OrTeam2OrderByDateDesc(String teamName1 , String teamName2 , Pageable pageable);

    // best to have this handled here making the code loose 
    default List<Match> findLatestMatchesByTeam(String teamName , int count){
        Pageable pageable  = PageRequest.of(0 ,count );
        return getByTeam1OrTeam2OrderByDateDesc(teamName, teamName, pageable);
    }
}
