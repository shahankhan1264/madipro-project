import java.util.LinkedList;

public class program27 {

    static int length(LinkedList<Integer> list) {
        int count = 0;

        for (Integer val : list) {
            count++;
        }

        return count;
    }

    public static void main(String[] args) {

        LinkedList<Integer> list = new LinkedList<>();
        list.add(1);
        list.add(2);
        list.add(3);
        list.add(4);

        System.out.println("Length: " + length(list));
    }
}
