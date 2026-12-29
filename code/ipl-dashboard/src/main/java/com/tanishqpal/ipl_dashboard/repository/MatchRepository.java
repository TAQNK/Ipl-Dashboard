package com.tanishqpal.ipl_dashboard.repository;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.query.Param;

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

    //getting all matches by year for a team [both shows results one is more cleaner/explicit than the other]
    List<Match> getByTeam1AndDateBetweenOrTeam2AndDateBetweenOrderByDateDesc(String team1 ,  LocalDate date1 , LocalDate date2 , String team2 , LocalDate date3 ,LocalDate date4);

//   @Query("select m from Match m where (m.team1 = :teamName or m.team2 = :teamName) and m.date between :dateStart and :dateEnd order by date desc")
//     List<Match> getMatchesByTeamBetweenDates(
//         @Param("teamName") String teamName, 
//         @Param("dateStart") LocalDate dateStart, 
//         @Param("dateEnd") LocalDate dateEnd
//     );
    
}
