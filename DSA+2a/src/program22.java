import java.util.HashSet;
import java.util.LinkedList;

public class program22{
    static boolean hasCycle(LinkedList<Integer> list) {

        HashSet<Integer> seen = new HashSet<>();

        for (Integer val : list) {
            if (seen.contains(val)) {
                return true; 
            }
            seen.add(val);
        }
        return false;
    }

    public static void main(String[] args) {

        LinkedList<Integer> list = new LinkedList<>();
        list.add(1);
        list.add(2);
        list.add(3);
        list.add(2); 

        System.out.println("Has cycle: " + hasCycle(list));
    }
}